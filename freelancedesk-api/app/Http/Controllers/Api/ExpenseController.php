<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Expense\StoreExpenseRequest;
use App\Http\Requests\Expense\UpdateExpenseRequest;
use App\Http\Resources\ExpenseResource;
use App\Models\Expense;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Gate;

class ExpenseController extends Controller
{
    public function index(Project $project) : AnonymousResourceCollection
    {
        Gate::authotize('view', $project);
        return ExpenseResource::collection($project->expenses()->latest('spent_at')->get());

    }

    public function store(StoreExpenseRequest $request, Project $project): ExpenseResource
    {
        Gate::authorize('update', $project);
        return new ExpenseResource($project->expenses()->create($request->validated()));
    }

    public function update(UpdateExpenseRequest $request, Expense $expense): ExpenseResource
    {
        Gate::authorize('update', $expense->project);
        $expense->expenses()->update($request->validated());
        return new ExpenseResource($expense->refresh());
    }

    public function destroy( Expense $expense): JsonResponse
    {
        Gate::authorize('update', $expense->project);
        $expense->delete();
        return response()->json(null, 204);
    }
}
