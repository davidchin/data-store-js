import { Subscribable } from 'rxjs';
import Action from './action';
import DispatchableDataStore, { DispatchableAction, DispatchOptions } from './dispatchable-data-store';
import ReadableDataStore, { Filter, Subscriber, SubscribeOptions, Unsubscriber } from './readable-data-store';
import Reducer from './reducer';
export default class DataStore<TState, TAction extends Action = Action, TTransformedState = TState> implements ReadableDataStore<TTransformedState>, DispatchableDataStore<TTransformedState, TAction> {
    private _reducer;
    private _options;
    private _notification$;
    private _dispatchers;
    private _dispatchQueue$;
    private _state$;
    private _errors;
    constructor(reducer: Reducer<TState, TAction>, initialState?: Partial<TState>, options?: Partial<DataStoreOptions<TState, TAction, TTransformedState>>);
    dispatch<TDispatchAction extends TAction>(action: DispatchableAction<TDispatchAction, TTransformedState>, options?: DispatchOptions): Promise<TTransformedState>;
    getState(): TTransformedState;
    notifyState(): void;
    subscribe(subscriber: Subscriber<TTransformedState>, ...filters: Array<Filter<TTransformedState>>): Unsubscriber;
    subscribe(subscriber: Subscriber<TTransformedState>, options: SubscribeOptions<TTransformedState>): Unsubscriber;
    private _transformStates;
    private _dispatchAction;
    private _dispatchObservableAction;
    private _dispatchThunkAction;
    private _getDispatcher;
    private _getDispatchError;
}
export interface DataStoreOptions<TState, TAction, TTransformedState> {
    shouldWarnMutation: boolean;
    actionTransformer(action: Subscribable<TAction>): Subscribable<TAction>;
    equalityCheck(valueA: any, valueB: any): boolean;
    stateTransformer(state: TState): TTransformedState;
}
