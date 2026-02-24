const searchform = document.querySelector('form');
const moviecontainer = document.querySelector('.movie-container');
const inputBox = document.querySelector('.inputBox');

// function to fetch movie details using OMDB API 

const getMovieInfo = async (movie) => {
    try{
    const myAPIkey = "be3621be";
    const url = `https://www.omdbapi.com/?apikey=${myAPIkey}&t=${movie}`;


    const response = await fetch(url);
    if(!response.ok) {
        throw new Error("Unable to fetch movie data.");
    }
    const data = await response.json();

   showMovieData(data);

    }catch(error) {
        showerrorMessage("No Movie Found");

    }

    
}

// function to show movie data on screen
const showMovieData= (data) => {
    moviecontainer.innerHTML="";
    moviecontainer.classList.remove('nobackground');
    // use destructuring assignment
    const {Title, imdbRating, Genre, Released, Runtime, Actors, Plot, Poster } = data;

    const movieElement = document.createElement('div');
    movieElement.classList.add('movie-info');

    movieElement.innerHTML = `<h2>${Title}<h2>
                              <p><strong>Rating: &#11088;<strong>${imdbRating}<p/>`
    const movieGenreElement = document.createElement('div');
    movieGenreElement.classList.add('movie-genre');

    Genre.split(",").forEach(Element =>{
        const p = document.createElement('p');
        p.innerText = Element;
        movieGenreElement.appendChild(p);

    });
     
    movieElement.appendChild(movieGenreElement);

    movieElement.innerHTML += ` <p><strong>Released: <strong>${Released}<p/>
                               <p><strong>Duration: <strong>${Runtime}<p/>
                                <p><strong>Cast: <strong>${Actors}<p/>
                                 <p><strong>Plot: <strong>${Plot}<p/>`

    // crating a div for movie poster
    const moviePosterElement = document.createElement('div');
    moviePosterElement.classList.add('movie-poster');
    moviePosterElement.innerHTML = `<img src="${Poster}"/>`;


                      

    moviecontainer.appendChild(moviePosterElement);
    moviecontainer.appendChild(movieElement);                          
    
   }
 // function to display error messege
 const showerrorMessage =(message) =>{
    moviecontainer.innerHTML = `<h2>${message}</h2>`;
    moviecontainer.classList.add('nobackground');
 }



// adding event listener to search form
searchform.addEventListener('submit',(e)=> {
    e.preventDefault();
    console.log(inputBox.value)
   const movieName = inputBox.value.trim();
   if (movieName !== '') {
    showerrorMessage("Fetching Movie Information...");
    getMovieInfo(movieName);
   }
   else{
    moviecontainer.innerHTML = `<h2>Enter movie name to get information</h2>`;
    moviecontainer.classList.add('nobackground');

   }
    

});

