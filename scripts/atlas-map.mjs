// Run from the repository root with d3-geo, topojson-client and world-atlas installed.
import {geoNaturalEarth1,geoPath,geoGraticule} from 'd3-geo';
import {mesh,feature} from 'topojson-client';
import {createRequire} from 'node:module';
import {writeFileSync} from 'node:fs';
const world=createRequire(import.meta.url)('world-atlas/countries-50m.json');
const {land,countries}=world.objects;
const path=geoPath(geoNaturalEarth1().scale(320).translate([900,460]).precision(.15)).digits(2);
const data={
  coast:path(feature(world,land)),
  borders:path(mesh(world,countries,(a,b)=>a!==b)),
  grid:path(geoGraticule().step([15,15])())
};
writeFileSync('assets/earth.js','// Natural Earth 1:50m. See ATLAS.md.\nconst atlasPaths='+JSON.stringify(data)+';\n');
