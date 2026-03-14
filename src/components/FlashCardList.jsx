import React, { useState } from "react";
import KartuFlash from "./FlashCard";
import data from "../data/flashcards";

function DaftarFlashCard(){

  const [kartuTerpilih, setKartuTerpilih] = useState(null);

  return(

    <div className="card-grid">

      {data.map(function(item, index){

        return(
          <KartuFlash
            key={index}
            card={item}
            index={index}
            selected={kartuTerpilih}
            setSelected={setKartuTerpilih}
          />
        )

      })}

    </div>

  )
}

export default DaftarFlashCard;