// Fit smaller cards into a fixed viewport without increasing page height.
export function compactLessonGridSize(width,height,minCardHeight=180){
  const columns=Math.max(1,Math.min(5,Math.floor((width+12)/270)));
  const rows=Math.max(1,Math.min(4,Math.floor((height+12)/(minCardHeight+12))));
  const rowHeight=Math.max(0,Math.min(205,Math.floor((height-(rows-1)*12)/rows)));
  return {columns,rows,size:columns*rows,rowHeight};
}
