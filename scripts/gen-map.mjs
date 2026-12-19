import fs from 'node:fs'
import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo'
import { feature } from 'topojson-client'
const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-110m.json','utf8'))
const land = feature(topo, topo.objects.countries)
const W=1600,H=820
const proj = geoNaturalEarth1().fitExtent([[20,20],[W-20,H-20]], {type:'Sphere'})
const path = geoPath(proj).digits(0)
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" fill="none">
<path d="${path({type:'Sphere'})}" stroke="#C6A66B" stroke-width="2" opacity=".6"/>
<path d="${path(geoGraticule10())}" stroke="#C6A66B" stroke-width=".6" opacity=".35"/>
<path d="${path(land)}" fill="#C6A66B" fill-opacity=".18" stroke="#C6A66B" stroke-width=".9" stroke-opacity=".9"/>
</svg>`
fs.writeFileSync('public/images/textures/world-map.svg', svg)
console.log('map bytes', svg.length)
