import React from "react";

function KartuFlash(props) {

  const kartu = props.card;
  const nomor = props.index;
  const yangDipilih = props.selected;
  const ubahYangDipilih = props.setSelected;

  function ketikaDiKlik(){

    let sama = false;

    if(yangDipilih === nomor){
      sama = true;
    }

    if(sama === true){
      ubahYangDipilih(null);
    }
    else{
      ubahYangDipilih(nomor);
    }

  }

  let aktif = false;

  if(yangDipilih === nomor){
    aktif = true;
  }

  let kelasCard = "card ";

  if(aktif === true){
    kelasCard = kelasCard + "active answer-mode";
  }
  else{
    kelasCard = kelasCard + "question-mode";
  }

  let isiTampilan;

  if(aktif === true){

    isiTampilan = (
      <>
        <div className="card-top">
          <p className="card-label">Answer:</p>

          <span className={"difficulty " + kartu.difficulty.toLowerCase()}>
            {kartu.difficulty}
          </span>
        </div>

        <p className="question">{kartu.question}</p>
        <p className="answer">{kartu.answer}</p>
      </>
    );

  }
  else{

    isiTampilan = (
      <>
        <p className="card-label">Question {nomor + 1}</p>

        <p className="question">{kartu.question}</p>

        <span className={"difficulty " + kartu.difficulty.toLowerCase()}>
          {kartu.difficulty}
        </span>
      </>
    );

  }

  return(
    <div className={kelasCard} onClick={ketikaDiKlik}>
      {isiTampilan}
    </div>
  )

}

export default KartuFlash;