<?php

namespace App\Services;

use App\Models\Client;
use App\Models\Invoice;
use Illuminate\Support\Facades\DB;

class InvoiceService
{
    public function __construct(
        private DocumentNumberService $numbers
    ) {}

    public function create(Client $client, array $data): Invoice
    {
        return DB::transaction(function () use ($client, $data) {

            $items = $data['items'];

            unset($data['items']);

            $data['number'] = $this->numbers->nextInvoiceNumber();

            $invoice = $client->invoices()->create($data);

            $invoice->items()->createMany($items);
            /* $this->createItems($invoice, $items); */

            return $invoice;
        });
    }

    public function update(Invoice $invoice, array $data): Invoice
    {
        return DB::transaction(function () use ($invoice, $data) {

            $items = $data['items'];

            unset($data['items']);

            $invoice->update($data);

            // Elimino le vecchie voci
            $invoice->items()->delete();

            // Creo le nuove voci
            $invoice->items()->createMany($items);

            /* $this->createItems($invoice, $items);
 */
            return $invoice->fresh('items');
        });
    }

}
