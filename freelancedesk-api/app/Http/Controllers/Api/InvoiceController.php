<?php

namespace App\Http\Controllers\Api;

use App\Enums\InvoiceStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Invoice\StoreInvoiceRequest;
use App\Http\Requests\Invoice\UpdateInvoiceRequest;
use App\Http\Resources\InvoiceResource;
use App\Models\Client;
use App\Models\Invoice;
use App\Services\DocumentNumberService;
use App\Services\InvoiceService;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;

class InvoiceController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        $invoice = Invoice::whereHas('client', function ($query) {

            $query->where('user_id', Auth::id());
        })
            ->with(['client', 'items'])
            ->latest()
            ->paginate(15);

        return InvoiceResource::collection($invoice);
    }

    /**
     * Store the newly created resource in storage.
     */
    public function store(StoreInvoiceRequest $request, Client $client, InvoiceService $service): InvoiceResource
    {
        Gate::authorize('update', $client);

        $invoice = $service->create(
            $client,
            $request->validated()
        );

        return new InvoiceResource($invoice->load('items'));
    }

    /**
     * Display the resource.
     */
    public function show(Invoice $invoice): InvoiceResource
    {
        Gate::authorize('view', $invoice->client);
        return new InvoiceResource($invoice->load('items'));
    }

    public function update(UpdateInvoiceRequest $request, Invoice $invoice, InvoiceService $service): InvoiceResource
    {
        Gate::authorize('update', $invoice->client);

       $invoice = $service->update(
            $invoice,
            $request->validated()
        );

        return new InvoiceResource($invoice->refresh()->load('items'));
    }

    public function destroy(Invoice $invoice)
    {
        Gate::authorize('delete', $invoice->client);

        abort_if(
            $invoice->status !== InvoiceStatus::Draft,
            422,
            'Puoi eliminare solo le fatture in bozza.'
        );

        $invoice->delete();

        return response()->json(null, 204);
    }
}
