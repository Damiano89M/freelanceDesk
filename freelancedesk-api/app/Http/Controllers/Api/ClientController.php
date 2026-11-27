<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Client\StoreClientRequest;
use App\Http\Resources\ClientResource;
use App\Models\Client;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Gate;

class ClientController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection 
    {
        $clients = $request->user()->clients()->when($request->filled('search'), function ($query) use ($request) {
            $search = $request->string('search')->toString();
            $query->where(function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                ->orWhere('company', 'like', "%{$search}%")
                ->orWhere('email', 'like', "%{$search}%");
            });
        })->latest()->paginate(10);

        return ClientResource::collection($clients);
    }

    public function store(StoreClientRequest $request): JsonResponse
    {
        $client = $request->user()->clients()->create($request->validated());
        return new ClientResource($client)
            ->response()
            ->setStatusCode(201);
    } 

    public function show(Client $client): ClientResource
    {
        //la chiave 'view' fa riferimento alla funzione dentro ClientPolicy
        Gate::authorize('view', $client);
        return new ClientResource($client->load('projects'));
    }

    public function update(StoreClientRequest $request, Client $client): ClientResource
    {
        Gate::authorize('update', $client);
        $client->update($request->validated());
        return new ClientResource($client->refresh());
    }

    public function destroy(Client $client): JsonResponse
    {
        Gate::authorize('delete', $client);
        $client->delete();
        return response()->json(null, 204);
    }
}
