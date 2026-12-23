<?php

namespace App\Services;

use App\Models\Client;
use App\Models\Quote;
use App\Models\QuoteItem;
use Illuminate\Support\Facades\DB;

class QuoteService
{
    public function __construct(
        private DocumentNumberService $numbers
    ) {}

    public function create(Client $client, array $data): Quote
    {
        return DB::transaction(function () use ($client, $data) {

            $items = $data['items'];

            unset($data['items']);

            $data['number'] = $this->numbers->nextQuoteNumber();

            $quote = $client->quotes()->create($data);

            $quote->items()->createMany($items);
            /* $this->createItems($quote, $items); */

            return $quote;
        });
    }

    public function update(Quote $quote, array $data): Quote
    {
        return DB::transaction(function () use ($quote, $data) {

            $items = $data['items'];

            unset($data['items']);

            $quote->update($data);

            // Elimino le vecchie voci
            $quote->items()->delete();

            // Creo le nuove voci
            $quote->items()->createMany($items);

            /* $this->createItems($quote, $items);
 */
            return $quote->fresh('items');
        });
    }

    /* private function createItems(Quote $quote, array $items): void
    {
        foreach ($items as $itemData) {

            $item = new QuoteItem($itemData);

            // Calcolo gli importi della singola voce
            $item->calculateTotals();

            // Salvo la voce associandola al preventivo
            $quote->items()->save($item);
        }
    } */
}
