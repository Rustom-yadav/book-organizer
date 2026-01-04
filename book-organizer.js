const books = [
  {
    title: "The Silent Horizon",
    authorName: "A. K. Verma",
    releaseYear: 2018
  },
  {
    title: "Code & Consciousness",
    authorName: "Neha Sharma",
    releaseYear: 2020
  },
  {
    title: "Beyond the Algorithm",
    authorName: "Rohan Mehta",
    releaseYear: 2016
  },
  {
    title: "Fragments of Tomorrow",
    authorName: "Priya Nair",
    releaseYear: 2022
  },
  {
    title: "Logic in Motion",
    authorName: "S. R. Iyer",
    releaseYear: 2019
  }
];

function sortByYear(book1, book2) {
  if (book1.releaseYear < book2.releaseYear) {
    return -1;
  } else if (book1.releaseYear > book2.releaseYear) {
    return 1;
  } 
  return 0;
} 


const filteredBooks = books.filter(book => book.releaseYear <= 2020);

filteredBooks.sort(sortByYear);

console.log(filteredBooks);







