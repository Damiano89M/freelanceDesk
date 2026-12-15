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
        $items = $this->whenLoaded('items');
        return [
            'id' => $this->id,
            'number' => $this->number,
            'status' => $this->status->value,
            'issuedAt' => $this->issued_at?->toDateString(),
            'expiresAt' => $this->expires_at?->toDateString(),
            'notes' => $this->notes,
            'items' => $items,
            'subTotal' => $this->relationLoaded('items')
                ? $items->sum('subtotal')
                : null,

            'taxAmount' => $this->relationLoaded('items')
                ? $items->sum('tax_amount')
                : null,

            'total' => $this->relationLoaded('items')
                ? $items->sum('total')
                : null,

        ];
    }
}
