// Fit smaller cards into a fixed viewport without increasing page height.
export function compactLessonGridSize(width,height,minCardHeight=190){
  const columns=Math.max(1,Math.min(6,Math.floor((width+10)/255)));
  const rows=Math.max(1,Math.min(4,Math.floor((height+10)/(minCardHeight+10))));
  const rowHeight=Math.max(0,Math.min(224,Math.floor((height-(rows-1)*10)/rows)));
  return {columns,rows,size:columns*rows,rowHeight};
}
