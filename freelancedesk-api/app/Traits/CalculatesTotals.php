<?php

namespace App\Traits;

/**
 * @property float $quantity
 * @property float $unit_price
 * @property float $tax_rate
 * @property float $subtotal
 * @property float $tax_amount
 * @property float $total
 */

//Questo trait viene richiamato nei modelli QuoteItem e InvoiceItem per calcolare i totali di ciascun item, inclusi subtotale, importo tasse e totale complessivo.

trait CalculatesTotals
{

    protected static function bootCalculatesTotals(): void
    {
        static::saving(function ($item) {
            $item->calculateTotals();
        });
    }

    public function calculateTotals(): void
    {
        $this->subtotal = round(
            (float) $this->quantity * (float) $this->unit_price,
            2
        );

        $this->tax_amount = round(
            $this->subtotal * ((float) $this->tax_rate / 100),
            2
        );

        $this->total = round(
            $this->subtotal + $this->tax_amount,
            2
        );
    }
}
