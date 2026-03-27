const initialData = [
    {
        "id": 0,
        "name": "The Hangover",
        "type": "Film",
        "category": "comedy",
        "tags": "party, friends",
        "revies": "4.5/5",
        "comments": ["Hilarious movie!", "Loved the crazy adventure."]
    },
    {
        "id": 1,
        "name": "Inception",
        "type": "Film",
        "category": "sci-fi",
        "tags": "dreams, thriller",
        "revies": "5/5",
        "comments": ["Mind-bending plot!", "Nolan did it again.", "Amazing visuals."]
    },
    {
        "id": 2,
        "name": "Titanic",
        "type": "Film",
        "category": "romance",
        "tags": "drama, history",
        "revies": "4.8/5",
        "comments": ["Heartbreaking story.", "Jack and Rose forever."]
    },
    {
        "id": 3,
        "name": "The Dark Knight",
        "type": "Film",
        "category": "action",
        "tags": "superhero, crime",
        "revies": "5/5",
        "comments": ["Heath Ledger was phenomenal!", "Best Batman movie ever."]
    },
    {
        "id": 4,
        "name": "Frozen",
        "type": "Film",
        "category": "animation",
        "tags": "family, musical",
        "revies": "4.3/5",
        "comments": ["Let it go!", "Perfect for kids.", "Beautiful animation."]
    },
    {
        "id": 5,
        "name": "Avengers: Endgame",
        "type": "Film",
        "category": "action",
        "tags": "superhero, epic",
        "revies": "4.7/5",
        "comments": ["Epic finale!", "Loved the team-up scenes."]
    },
    {
        "id": 6,
        "name": "Interstellar",
        "type": "Film",
        "category": "sci-fi",
        "tags": "space, drama",
        "revies": "4.9/5",
        "comments": ["Stunning visuals and soundtrack.", "Complex but rewarding.", "Nolan's masterpiece."]
    },
    {
        "id": 7,
        "name": "Joker",
        "type": "Film",
        "category": "drama",
        "tags": "psychological, crime",
        "revies": "4.6/5",
        "comments": ["Intense and dark.", "Joaquin Phoenix was incredible."]
    },
    {
        "id": 8,
        "name": "Toy Story",
        "type": "Film",
        "category": "animation",
        "tags": "family, adventure",
        "revies": "4.5/5",
        "comments": ["Nostalgic classic.", "Great for kids and adults.", "Timeless story."]
    },
    {
        "id": 9,
        "name": "The Matrix",
        "type": "Film",
        "category": "sci-fi",
        "tags": "action, cyberpunk",
        "revies": "4.8/5",
        "comments": ["Red pill or blue pill?", "Action scenes are iconic."]
    },
    {
        "id": 10,
        "name": "Gladiator",
        "type": "Film",
        "category": "action",
        "tags": "history, epic",
        "revies": "4.7/5",
        "comments": ["Epic story of revenge.", "Russell Crowe was amazing."]
    },
    {
        "id": 11,
        "name": "Forrest Gump",
        "type": "Film",
        "category": "drama",
        "tags": "life, romance",
        "revies": "5/5",
        "comments": ["Life is like a box of chocolates.", "Heartwarming and emotional."]
    },
    {
        "id": 12,
        "name": "The Lion King",
        "type": "Film",
        "category": "animation",
        "tags": "family, musical",
        "revies": "4.9/5",
        "comments": ["Circle of life!", "Timeless Disney classic."]
    },
    {
        "id": 13,
        "name": "Parasite",
        "type": "Film",
        "category": "thriller",
        "tags": "drama, social",
        "revies": "4.8/5",
        "comments": ["Brilliant social commentary.", "Unexpected twists.", "Oscar well-deserved."]
    },
    {
        "id": 14,
        "name": "Deadpool",
        "type": "Film",
        "category": "comedy",
        "tags": "superhero, action",
        "revies": "4.4/5",
        "comments": ["Hilarious and action-packed.", "Breaking the fourth wall is genius."]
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

