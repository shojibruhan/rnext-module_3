import { useRef, useState } from "react";

export default function CatFriends() {
  const itemsRef = useRef(null);
  const [catList, setCatList] = useState(setupCatList);

  function scrollToCat(cat) {
    const map = getMap();
    const node = map.get(cat);
    node.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }

  function getMap() {
    if (!itemsRef.current) {
      // Initialize the Map on first usage.
      itemsRef.current = new Map();
    }
    return itemsRef.current;
  }

  return (
    <>
      <nav>
        <button onClick={() => scrollToCat(catList[0])}>Neo</button>
        <button onClick={() => scrollToCat(catList[5])}>Millie</button>
        <button onClick={() => scrollToCat(catList[9])}>Bella</button>
      </nav>
      <div>
        <ul>
          {catList.map((cat) => (
            <li
              key={cat}
              ref={(node) => {
                const map = getMap();
                map.set(cat, node);

                return () => {
                  map.delete(cat);
                };
              }}
            >
              <img src={cat} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function setupCatList() {
  const catList = [
    "https://placecats.com/300/200",
    "https://placecats.com/neo/300/200",
    "https://placecats.com/millie/300/200",
    "https://placecats.com/millie_neo/300/200",
    "https://placecats.com/neo_banana/300/200",
    "https://placecats.com/neo_2/300/200",
    "https://placecats.com/bella/300/200",
    "https://placecats.com/g/300/200",
  ];
  //   for (let i = 0; i < 10; i++) {
  //     catList.push("https://placecats.com/neo/300/200" );
  //   }

  return catList;
}
