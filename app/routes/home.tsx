import {useState, useEffect} from "react";
import { Link } from "react-router";


function ResultItem({word, isActive} : {word: string, isActive: boolean}){
    return <div className="resultItem">
        <a className={isActive? 'active': 'inactive'} href="#" onClick={()=>console.log(word)}>{word}</a>
    </div>
}

function ResultList({results, cursor} : {results: string[], cursor: number}){
    return <div className="resultList">
        {results.map((result, index) => <ResultItem key={`item-${index}`} word={result} isActive={cursor === index} />)}
    </div>
}

export default function Home() {
    const [searchResults, setSearchResults] = useState<string[]>([]);
    const [cursor, setCursor] = useState(-1);

    async function onTextChange(event){
        const value = event.target.value;
        const searchRequest = await fetch(`http://localhost:3000/search?query=${value}`)
        const results = await searchRequest.json();
        setSearchResults(results);
    }

    function onKeyDown(event){
        if(searchResults.length === 0){
            setCursor(0);
            return;
        }
        if (event.keyCode === 38 && cursor >= 0) {
            setCursor(cursor - 1);
        } else if(event.keyCode === 40 && cursor < searchResults.length){
            setCursor(cursor + 1);
        } else if(event.keyCode === 13){
            console.log(searchResults[cursor])
        }
    }

    return <div className="autocomplete">
        <div className="search">
            <div><label htmlFor="search">Search</label></div>
            <input type="text" name="search" onChange={onTextChange} onKeyDown={onKeyDown} />
            <ResultList results={searchResults} cursor={cursor}/>
        </div>
    </div>;
}
