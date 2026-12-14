import type { Coordinates } from "./maps";

// Keep catalogue strings as JSON data and DOM text, never executable markup.
export function mapDocument(points: (Coordinates & { id: string; name: string })[], selectedId: string | null, dark: boolean, userLocation?: Coordinates | null, userLabel = "Konumun") {
  const payload = JSON.stringify({ points, selectedId, userLocation, userLabel }).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">
<style>html,body,#map{margin:0;height:100%;width:100%;background:${dark ? "#2C2A26" : "#F8F5F0"}}.pin{border:3px solid white;border-radius:50%;box-shadow:0 2px 6px #0005;background:#B95E43}.pin.selected{background:#697D61}.leaflet-tooltip{font:13px system-ui}.leaflet-control-attribution{font-size:10px}</style></head><body><div id="map" aria-label="İstanbul"></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<script>
try {
 const data=${payload};
 const map=L.map('map',{scrollWheelZoom:false}).setView([41.035,29.035],10);
 const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>'}).addTo(map);
 let loaded=false;
 tiles.on('tileload',()=>{if(!loaded){loaded=true;parent.postMessage({type:'gezgin-map-ready'},'*')}});
 tiles.on('tileerror',()=>{if(!loaded)parent.postMessage({type:'gezgin-map-error'},'*')});
 const markers=new Map();
 const icon=(selected)=>L.divIcon({className:'pin'+(selected?' selected':''),iconSize:[20,20],iconAnchor:[10,10]});
 data.points.forEach(p=>{
   const label=document.createElement('span');label.textContent=p.name;
   const marker=L.marker([p.latitude,p.longitude],{icon:icon(p.id===data.selectedId),title:p.name}).addTo(map).bindTooltip(label);
   marker.on('click',()=>parent.postMessage({type:'gezgin-map-select',id:p.id},'*'));
   markers.set(p.id,marker);
 });
 const bounds=data.points.map(p=>[p.latitude,p.longitude]);
 if(data.userLocation){
   const label=document.createElement('span');label.textContent=data.userLabel;
   L.circleMarker([data.userLocation.latitude,data.userLocation.longitude],{radius:9,color:'#fff',weight:3,fillColor:'#3578C8',fillOpacity:1}).addTo(map).bindTooltip(label);
   bounds.push([data.userLocation.latitude,data.userLocation.longitude]);
 }
 if(bounds.length===1)map.setView(bounds[0],14);
 else if(bounds.length>1)map.fitBounds(bounds,{padding:[32,32],maxZoom:15});
 window.addEventListener('message',event=>{
   if(event.source!==parent||event.data?.type!=='gezgin-map-selection')return;
   markers.forEach((marker,id)=>marker.setIcon(icon(id===event.data.id)));
 });
 new ResizeObserver(()=>map.invalidateSize()).observe(document.getElementById('map'));
}catch(error){parent.postMessage({type:'gezgin-map-error'},'*')}
</script></body></html>`;
}
