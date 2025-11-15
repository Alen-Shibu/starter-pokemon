import React from 'react'
import styles from './Card.module.css'

const pokemon = [
  // -------------------- GEN 1 --------------------
  {
    image: "https://www.shutterstock.com/image-photo/bulbasaur-drawing-that-high-quality-600nw-2566688573.jpg",
    type: "Grass",
    Pokedex_no: "001",
    para: "Bulbasaur stores energy in its plant bulb, absorbing sunlight to grow stronger."
  },
  {
    image: "https://miro.medium.com/1*Hxptm5gIRc3HyYXzw5nfpw.png",
    type: "Fire",
    Pokedex_no: "004",
    para: "Charmander's tail flame shows its strength and mood, glowing brighter when it battles."
  },
  {
    image: "https://preview.redd.it/oj0d97dt11461.jpg?width=640&crop=smart&auto=webp&s=078052c7a32828f3a4dbf61f9891622c7980da79",
    type: "Water",
    Pokedex_no: "007",
    para: "Squirtle uses its shell for protection and shoots high-pressure water jets with accuracy."
  },

  // -------------------- GEN 2 --------------------
  {
    image: "data:image/jpeg;base64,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",
    type: "Grass",
    Pokedex_no: "152",
    para: "Chikorita waves its leaf to check humidity and temperature around it."
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnCcD3BI1mjXfwrNQIpADt0quIiH4xJ-GZ_w&s",
    type: "Fire",
    Pokedex_no: "155",
    para: "Cyndaquil curls up when scared and releases flames from its back for protection."
  },
  {
    image: "https://i.redd.it/n6dve16imq031.png",
    type: "Water",
    Pokedex_no: "158",
    para: "Totodile is energetic and playful, often biting things to test its powerful jaws."
  },

  // -------------------- GEN 3 --------------------
  {
    image: "https://i.pinimg.com/736x/d3/0c/3f/d30c3f7e28c0073080ec4b32f625aa1d.jpg",
    type: "Grass",
    Pokedex_no: "252",
    para: "Treecko is calm and confident, and it can climb walls with ease using its sticky feet."
  },
  {
    image: "https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/255.png",
    type: "Fire",
    Pokedex_no: "255",
    para: "Torchic stores fire in its belly and shoots out fireballs strong enough to scorch opponents."
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa8WThqr89iM_ZhoprqfGCMgtDFfTBVRi3Mw&s",
    type: "Water",
    Pokedex_no: "258",
    para: "Mudkip uses the fin on its head as a radar to sense motion in water and mud."
  },

  // -------------------- GEN 4 --------------------
  {
    image: "https://db.pokemongohub.net/_next/image?url=%2Fimages%2Fofficial%2Ffull%2F387.webp&w=640&q=75",
    type: "Grass",
    Pokedex_no: "387",
    para: "Turtwig carries a soil-covered shell that hardens as it absorbs water."
  },
  {
    image: "https://www.giantbomb.com/a/uploads/scale_medium/13/135472/1898412-390chimchar.png",
    type: "Fire",
    Pokedex_no: "390",
    para: "Chimchar is very agile and its tail flame never goes out, even in the rain."
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3hsaGzbWooHtWut14SYkJGNEvFcIiKWeolA&s",
    type: "Water",
    Pokedex_no: "393",
    para: "Piplup is proud and energetic, known for its strong swimming abilities."
  },

  // -------------------- GEN 5 --------------------
  {
    image: "https://preview.redd.it/ashs-snivy-is-kinda-disappointing-v0-hok15e12u6wd1.jpeg?width=640&crop=smart&auto=webp&s=1c3b2b903787b6664d2631ed31300a656f3bd35e",
    type: "Grass",
    Pokedex_no: "495",
    para: "Snivy is quick and elegant, drawing power from sunlight to move even faster."
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyIavck7UQLUOa09hVGyQl1vZqux0KwgrZAA&s",
    type: "Fire",
    Pokedex_no: "498",
    para: "Tepig can release powerful fire blasts from its snout and loves to eat."
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvu0rxHU4qXOENrWWpX8yYt0YxImSIYAGSiw&s",
    type: "Water",
    Pokedex_no: "501",
    para: "Oshawott uses its scalchop as a weapon, practicing moves to perfect its attacks."
  },

  // -------------------- GEN 6 --------------------
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbyek3El31FYTJKRQwPD4R2M1ZHm96AEVRSQ&s",
    type: "Grass",
    Pokedex_no: "650",
    para: "Chespin's shell is incredibly tough, allowing it to withstand powerful attacks."
  },
  {
    image: "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2025/01/pokemon-fennekin.jpg",
    type: "Fire",
    Pokedex_no: "653",
    para: "Fennekin chews on twigs to calm itself and blows hot air from its ears when angry."
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTktpkfKTTIeMFluChoEfjT4jZlCwRo65Gg3A&s",
    type: "Water",
    Pokedex_no: "656",
    para: "Froakie creates foam to protect itself and moves with incredible speed and agility."
  },

  // -------------------- GEN 7 --------------------
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbQVZ0ADMIVsatJMkzip2N1W35NDiVIqsiVg&s",
    type: "Grass",
    Pokedex_no: "722",
    para: "Rowlet stores energy during the day and strikes silently with precise kicks."
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJRe9tH7VtQIfcwzaJevglyrpny79vaXfrJA&s",
    type: "Fire",
    Pokedex_no: "725",
    para: "Litten grooms itself with fiery saliva and launches blazing fur when threatened."
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0T2Ezh9hAktYeHxPH4FMNATzyxoEijetDmA&s",
    type: "Water",
    Pokedex_no: "728",
    para: "Popplio forms balloons from its nose and uses them to perform tricks or battle."
  }
];


const Card = () => {
  return (
    pokemon.map((elem,idx)=>{
        return  <div key={idx} className={`${styles.card} ${styles[elem.type.toLowerCase()]}`}>
      <img src={elem.image} alt="Charmander" />
      <div className={styles.pokedex}>
      <h5 className={`${styles[elem.type]}`}>{elem.type}</h5>
      <h6>#{elem.Pokedex_no}</h6>
      </div>
      <p>{elem.para}</p>
      <button>Read More</button>
    </div>
        
    })
  )
}

export default Card
