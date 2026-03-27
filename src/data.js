const initialData = [
    {
        "id": 1,
        "name": "John"
    },
    {
        "id": 2,
        "name": "Jane"
    }
];

export function getData() {
    // check if data is already in local storage
    const dataInLocalStorage = localStorage.getItem('data')

    // if data is in local storage, return it
    if (dataInLocalStorage) {
        return JSON.parse(dataInLocalStorage)
    }

    // save data to local storage and return it
    localStorage.setItem('data', JSON.stringify(initialData))

    return initialData
}

