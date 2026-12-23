<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class QuoteResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'number' => $this->number,
            'status' => $this->status->value,
            'issuedAt' => $this->issued_at?->toDateString(),
            'expiresAt' => $this->expires_at?->toDateString(),
            'notes' => $this->notes,
            'items' => $this->whenLoaded('items'),
            'client' => new ClientResource($this->whenLoaded('client')),
            'subTotal' => $this->whenLoaded('items', fn() => round($this->items->sum('subtotal'), 2)),
            'taxAmount' => $this->whenLoaded('items', fn() => round($this->items->sum('tax_amount'), 2)),
            'total' => $this->whenLoaded('items', fn() => round($this->items->sum('total'), 2)),

        ];
    }
}
