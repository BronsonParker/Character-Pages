# Character-Pages
This one was a bit of a slog btw because I was having bugs galore. Some of them were just typos because my keyboard is tripping 24/7 but I also accidentally skipped a step TWICE because I kept having to stop and was unsure of where I was when I got back. Entirely my fault for not making a note before I left to do stuff in meatspace.

## API
Rick and Morty API, specifically the characters section.
The the link for the API itself is: https://rickandmortyapi.com/api/

## How paging works
Paging is surprisingly simple. You tell Math.ceil what number you are rounding by (the number of items per page) and how many total items you have, and it creates a number of pages. You set your page total variable to that rounded number. Your pages start at one and each time you move up by one page, the list on that page starts from [(the number of items per page)*(previous page number)+1]. So, for us in this page, it is essential like this, in mathematic notation:

826 entries / 20 per page = 41.3 pages = ~42 pages

Our ceiling rounding sets it to 42 pages because of the spillover, regardless of how many or how few. Then, to determine what page the entries start from, you use once again [(items per page)*(prev page)+1]

For example, for page 1 we have [(20)*(0)+1] so it starts with card one. Page two starts at 21 because [20*1+1]=21. Page 42 starts contains 821 through the end of 826 because [20*41+1]=821. You get the idea.

## Live site
https://bronsonparker.github.io/Character-Pages/