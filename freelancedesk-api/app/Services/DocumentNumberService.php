<?php

namespace App\Services;

use App\Models\Quote;
use App\Models\Invoice;

class DocumentNumberService
{
    public function nextQuoteNumber(): string 
    {
        return $this->next('Q', Quote::class);
    }

    public function nextInvoiceNumber(): string 
    {
        return $this->next('INV', Invoice::class);
    }

    /* private function next(string $prefix, string $model): string
    {
        $year = now()->year;
        $count = $model::query()
            ->where('number', 'like', "$prefix-$year-%")
            ->count() + 1;

        return sprintf('%s-%d-%04d', $prefix, $year, $count);
    } */

    private function next(string $prefix, string $model): string
    {
        $year = now()->year;

        $lastNumber = $model::query()
            ->where('number', 'like', "$prefix-$year-%")
            ->orderByRaw('CAST(SUBSTRING_INDEX(number, "-", -1) AS UNSIGNED) DESC')
            ->value('number');

        $nextNumber = $lastNumber
            ? (int) substr($lastNumber, strrpos($lastNumber, '-') + 1) + 1
            : 1;

        return sprintf('%s-%d-%04d', $prefix, $year, $nextNumber);
    }
}
