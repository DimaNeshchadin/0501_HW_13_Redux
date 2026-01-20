import { SET_FILTER } from './action'

const initialState = {
    users: [
        { id: 1, name: 'Dima' },
        { id: 2, name: 'Mark' },
        { id: 3, name: 'Maria' },
        { id: 4, name: 'Tobi' },
        { id: 5, name: 'Sofia' },
    ],
    filter: '',
};

const filterReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_FILTER:
            return {
                ...state,
                filter: action.payload,
            };
        default:
            return state;
    }
}

export default filterReducer;