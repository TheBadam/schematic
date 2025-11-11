import { useEffect, useRef, useState } from "react";

function App() {
  const boxRef = useRef(null);
  const [size, setSize] = useState({width: 100, height: 100});
  
  useEffect(() => {
      // on initial render
      setTimeout(() => {
        updateSize();
      }, 0);

      // gets the size and updates state
      function updateSize() {
        if (!boxRef?.current) {
          return;
        }
        const { width, height } =  boxRef.current.getBoundingClientRect();
        const size = {
          width,
          height
        }
        setSize(size)
      };
      // event listener
      window.addEventListener("resize", updateSize);
      // remove the event listener before the component gets unmounted
      return () => window.removeEventListener("resize", updateSize);

  }, [])

	return (
		<div ref={boxRef} style={{width: "500px", height: "500px"}}>
			<svg
				width={size.width}
				height={size.height}
				viewBox={`${-size.width/2} ${-10} ${size.width} ${size.height}`}
				style={{ border: "1px solid green" }}
        fill="#DBDBDB"
			>

      {stack([
          {
            w: 100,
            h: 100,
            draw: Shapes.holeN
          },
          {
            w: 50,
            h: 100,
            draw: Shapes.holeN
          },
      ], {y: 100})}
              {stack([
          {
            w: 100,
            h: 100,
            draw: Shapes.hole
          },
          {
            w: 50,
            h: 100,
            draw: Shapes.hole
          },
      ])}
			</svg>
		</div>
	);
}

export default App;

interface XY {
  x?: number,
  y?: number
}

interface Shape {
  w: number, h: number, draw: (x: number, y: number, w: number, h: number) => SVGAElement
}

interface Element {
  pos: XY,
  shape: Shape
}

function stack(elements: Shape[], origin = {x: 0, y: 0}) {
  let prevY: number = origin.y;
  return elements.map(element => {
    const currentY = prevY;
    prevY = currentY + element.h;
    const center = (origin?.x ?? 0) - element.w/2;
    return element.draw(center, currentY, element.w, element.h);
  })
}

const Shapes = {
  hole: (x, y, w, h) => (<rect x={x} y={y} width={w} height={h} />),
  holeN: (x, y, w, h) => (<rect x={x} y={y} width={w} height={h} fill="green" />)
}
