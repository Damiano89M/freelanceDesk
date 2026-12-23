
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">

    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            color: #333;
        }

        .header {
            margin-bottom: 30px;
            border-bottom: 2px solid #333;
            padding-bottom: 15px;
        }

        .header h1 {
            margin: 0;
            font-size: 24px;
        }

        .quote-info {
            margin-bottom: 25px;
        }

        .quote-info p {
            margin: 5px 0;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }

        th, td {
            border: 1px solid #ddd;
            padding: 9px;
            text-align: left;
            width: auto !important;
        }

        th {
            background-color: #f2f2f2;
        }

        .text-right {
            text-align: right;
        }

        .totals {
            width: 45%;
            margin-left: auto;
            margin-top: 25px;
        }

        .totals td {
            padding: 8px;
        }

        .grand-total {
            font-weight: bold;
            font-size: 14px;
            background-color: #f2f2f2;
        }

        .notes {
            margin-top: 35px;
        }
    </style>
</head>

<body>

    <div class="header">
        <h1>PREVENTIVO</h1>
        <p>Numero: {{ $quote->number }}</p>
    </div>

    <div class="quote-info">
        <h3>Dati preventivo</h3>

        <p>
            <strong>Cliente:</strong>
            {{ $quote->client->name }}
        </p>

        <p>
            <strong>Data emissione:</strong>
            {{ $quote->issued_at?->format('d/m/Y') }}
        </p>

        <p>
            <strong>Data scadenza:</strong>
            {{ $quote->expires_at?->format('d/m/Y') }}
        </p>
    </div>

    <h3>Dettaglio prestazioni</h3>

    <table>
        <thead>
            <tr>
                <th>Descrizione</th>
                <th>Quantità</th>
                <th>Prezzo unitario</th>
                <th>IVA</th>
                <th>Totale</th>
            </tr>
        </thead>

        <tbody>
            @foreach ($quote->items as $item)
                <tr>
                    <td>{{ $item->description }}</td>

                    <td>{{ $item->quantity }}</td>

                    <td class="text-right">
                        € {{ number_format((float) $item->unit_price, 2, ',', '.') }}
                    </td>

                    <td>
                        {{ $item->tax_rate }}%
                    </td>

                    <td class="text-right">
                        € {{ number_format((float) $item->total, 2, ',', '.') }}
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <table class="totals">
        <tr>
            <td>Imponibile</td>
            <td class="text-right">
                € {{ number_format($quote->items->sum('subtotal'), 2, ',', '.') }}
            </td>
        </tr>

        <tr>
            <td>IVA</td>
            <td class="text-right">
                € {{ number_format($quote->items->sum('tax_amount'), 2, ',', '.') }}
            </td>
        </tr>

        <tr class="grand-total">
            <td>Totale</td>
            <td class="text-right">
                € {{ number_format($quote->items->sum('total'), 2, ',', '.') }}
            </td>
        </tr>
    </table>

    @if ($quote->notes)
        <div class="notes">
            <h3>Note</h3>
            <p>{{ $quote->notes }}</p>
        </div>
    @endif

</body>
</html>
