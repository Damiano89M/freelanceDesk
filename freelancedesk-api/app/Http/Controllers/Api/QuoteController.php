<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Quote\StoreQuoteRequest;
use App\Http\Resources\QuoteResource;
use App\Models\Client;
use App\Models\Quote;
use App\Services\QuoteService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;

/* class QuoteController extends Controller
{
    public function store(StoreQuoteRequest $request, Client $client, DocumentNumberService $numbers): QuoteResource
    {
        Gate::authorize('update', $client);

        $quote = DB::transaction(function () use ($request, $client, $numbers) {
            $data = $request->validated();
            $items = $data['items'];
            unset($data['items']);
            $data['number'] = $numbers->nextQuoteNumber();
            $quote = $client->quotes()->create($data);
            $quote->items()->createMany($items);

            return $quote;
        });
        return new QuoteResource($quote->load('items'));
    }

    public function show(Quote $quote): QuoteResource
    {
        Gate::authorize('view', $quote->client);

        return new QuoteResource($quote->load('items'));
    }

    public function update(StoreQuoteRequest $request, Quote $quote): QuoteResource
    {
        Gate::authorize('update', $quote->client);

        DB::transaction(function () use ($request, $quote) {
            $data = $request->validated();
            $items = $data['items'];
            unset($data['items']);
            $quote->update($data);
            $quote->items()->delete();
            $quote->items()->createMany($items);

        });
        
        return new QuoteResource($quote->refresh()->load('items'));
    }
} */

class QuoteController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        $quotes = Quote::whereHas('client', function ($query) {
            $query->where('user_id', Auth::id());
        })
            ->with(['client', 'items'])
            ->latest()
            ->paginate(15);

        return QuoteResource::collection($quotes);
    }

    public function store(StoreQuoteRequest $request, Client $client, QuoteService $service): QuoteResource
    {

        Gate::authorize('update', $client);

        $quote = $service->create(
            $client,
            $request->validated()
        );

        return new QuoteResource($quote->load('items'));
    }

    public function show(Quote $quote): QuoteResource
    {
        Gate::authorize('view', $quote->client);

        return new QuoteResource($quote->load('items'));
    }

    public function update(StoreQuoteRequest $request, Quote $quote, QuoteService $service): QuoteResource
    {

        Gate::authorize('update', $quote->client);

        $quote = $service->update(
            $quote,
            $request->validated()
        );

        return new QuoteResource($quote);
    }

    public function destroy(Quote $quote)
    {
        Gate::authorize('delete', $quote->client);
        $quote->delete();
        return response()->json(null, 204);
    }

    public function downloadPdf(Quote $quote)
    {
        Gate::authorize('view', $quote->client);

        $quote->load(['client', 'items']);

        $pdf = Pdf::loadView('pdf.quote', compact('quote'))
            ->setPaper('a4', 'portrait');

        return $pdf->download("preventivo-{$quote->number}.pdf");
    }
}
