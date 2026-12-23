<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Traits\CalculatesTotals;
class InvoiceItem extends Model
{
    use HasFactory;
    use CalculatesTotals;

    protected $fillable = [
        'invoice_id',
        'description',
        'quantity',
        'unit_price',
        'tax_rate',
    ];

    protected function casts(): array
    {
        return [
            'quantity' => 'decimal:2',
            'unit_price' => 'decimal:2',
            'tax_rate' => 'decimal:2',
            'subtotal' => 'decimal:2',
            'tax_amount' => 'decimal:2',
            'total' => 'decimal:2',
        ];
    }

    public function invoice(): BelongsTo
    {
        return $this->belongsTo(Invoice::class);
    }

     /*  public function calculateTotals(): void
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
    } */
}
