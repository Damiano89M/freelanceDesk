<?php

use \App\Http\Controllers\Api\TimeEntryController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\ExpenseController;
use App\Http\Controllers\Api\InvoiceController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\QuoteController;
use App\Http\Controllers\Api\TaskController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    //CLIENT
    Route::apiResource('/clients', ClientController::class);

    //PROJECT
    Route::post('/clients/{client}/projects', [ProjectController::class, 'store']);
    Route::apiResource('/projects', ProjectController::class)->except('store');

    //TASK
    Route::get('/projects/{project}/tasks', [TaskController::class, 'index']);
    Route::post('/projects/{project}/tasks', [TaskController::class, 'store']);
    Route::put('/tasks/{task}', [TaskController::class, 'update']);
    Route::delete('/tasks/{task}', [TaskController::class, 'destroy']);

    //TIME ENTRY
    Route::get('/projects/{project}/time-entries', [TimeEntryController::class, 'index']);
    Route::post('/projects/{project}/time-entries/start', [TimeEntryController::class, 'start']);
    Route::post('/time-entries/{timeEntry}/stop', [TimeEntryController::class, 'stop']);

    //EXPENSE
    Route::get('/projects/{project}/expense', [ExpenseController::class, 'index']);
    Route::post('/projects/{project}/expense', [ExpenseController::class, 'store']);
    Route::put('/expense/{expense}', [ExpenseController::class, 'update']);
    Route::delete('/expense/{expense}', [ExpenseController::class, 'destroy']);

    //DASHBOARD
    Route::get('/dashboard', DashboardController::class);

    //QUOTE
    Route::get('/quotes', [QuoteController::class, 'index']);
    Route::post('/clients/{client}/quotes', [QuoteController::class, 'store']);
    Route::get('/quotes/{quote}', [QuoteController::class, 'show']);
    Route::put('/quotes/{quote}', [QuoteController::class, 'update']);
    Route::delete('/quotes/{quote}', [QuoteController::class, 'destroy']);
    Route::get('/quotes/{quote}/pdf', [QuoteController::class, 'downloadPdf']);

    //INVOICE
    Route::get('/invoices', [InvoiceController::class, 'index']);
    Route::post('/clients/{client}/invoices', [InvoiceController::class, 'store']);
    Route::get('/invoices/{invoice}', [InvoiceController::class, 'show']);
    Route::put('/invoices/{invoice}', [InvoiceController::class, 'update']);
    Route::delete('invoices/{invoice}', [InvoiceController::class, 'destroy']);
});
