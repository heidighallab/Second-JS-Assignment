var qoutes = [
    {
        "qoute": "Be yourself; everyone else is already taken.",
        "author": "--Oscar Wilde"
    },
    {
        "qoute": "So many books, so little time.",
        "author": "--Frank Zappa"
    },
    {
        "qoute": "A room without books is like a body without a soul.",
        "author": "--Marcus Tullius Cicero"
    },
    {
        "qoute": "You only live once, but if you do it right, once is enough.",
        "author": "--Mae West"
    },
    {
        "qoute": "Be the change that you wish to see in the world.",
        "author": "--Mahatma Gandhi"
    },
    {
        "qoute": "If you tell the truth, you don't have to remember anything.",
        "author": "--Mark Twain"
    },
    {
        "qoute": "A friend is someone who knows all about you and still loves you.",
        "author": "--Elbert Hubbard"
    },
];

function randomQoute()
{
    var random = +(Math.random()*qoutes.length + 1);
    document.getElementById("qoute").innerHTML = `${qoutes[random].qoute}`;
    document.getElementById("author").innerHTML = `${qoutes[random].author}`;
}