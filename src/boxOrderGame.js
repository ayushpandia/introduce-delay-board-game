import { useState, useEffect } from "react";

const NET_SIZE = 7;
const DELAY_IN_DESELECTION = 1000; // (ms)

export default function BoxOrderGameComponent(n) {
  const [selectedItems, setSelectedItems] = useState([]);
  const [boxesVisibilityMap, setBoxesVisibilityMap] = useState(new Map());

  const handleClick = (e) => {
    const elementID = e.target.getAttribute("data-id");
    if (elementID == null) {
      return;
    }
    if (boxesVisibilityMap.get(elementID) == true) return; // already selected

    const boxesVisibilityMapCopy = new Map(boxesVisibilityMap);
    boxesVisibilityMapCopy.set(elementID, true);
    setBoxesVisibilityMap(boxesVisibilityMapCopy);
    setSelectedItems([...selectedItems, elementID]);
  };

  const sleep = (delay) => {
    return new Promise((resolve) => setTimeout(resolve, delay));
  };

  const triggerDeselection = async (selectedItems) => {
    for (let idx = NET_SIZE - 1; idx >= 0; idx--) {
      await sleep(DELAY_IN_DESELECTION);
      const elementId = selectedItems[idx];
      setBoxesVisibilityMap((prev) => {
        let newMap = new Map(prev);
        newMap.set(elementId, false);
        return newMap;
      });
      if (idx === 0) setSelectedItems([]);
    }
  };

  useEffect(() => {
    if (selectedItems.length === NET_SIZE) {
      triggerDeselection(selectedItems);
    }
  }, [selectedItems]);

  return (
    <>
      <h1>Select boxes in an order</h1>
      <div className="box-component">
        <div className="box-row-1" onClick={handleClick}>
          {[1, 2, 3].map((val) => {
            let boxId = `row1${val}`;
            let isVisible = boxesVisibilityMap.get(boxId) ?? false;
            return (
              <div
                data-id={boxId}
                className={isVisible ? "box-item-on" : "box-item"}
              ></div>
            );
          })}
        </div>
        <div className="box-col-1" onClick={handleClick}>
          {[1].map((val) => {
            let boxId = `col1${val}`;
            let isVisible = boxesVisibilityMap.get(boxId) ?? false;
            return (
              <div
                data-id={boxId}
                className={isVisible ? "box-item-on" : "box-item"}
              ></div>
            );
          })}
        </div>
        <div className="box-row-n" onClick={handleClick}>
          {[1, 2, 3].map((val) => {
            let boxId = `rown${val}`;
            let isVisible = boxesVisibilityMap.get(boxId) ?? false;
            return (
              <div
                data-id={boxId}
                className={isVisible ? "box-item-on" : "box-item"}
              ></div>
            );
          })}
        </div>
      </div>
    </>
  );
}
