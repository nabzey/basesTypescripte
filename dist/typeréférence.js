"use strict";
// vcest comm spread il copie sans modifier original bi
//avec spreadoperator
const premier = { nom: 'sow', prenom: 'amadou' };
const premiere = Object.assign({}, premier);
premiere.prenom = 'Arame',
    console.log(premiere);
//il est aussi possible de le faire par assign ou json
