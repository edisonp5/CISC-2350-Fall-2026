function showCity() {
    let state = document.getElementById("state").value;
    let city = document.getElementById("city");
    city.innerHTML = '<option value="">Select</option>';
    document.getElementById("county").innerHTML = "";
    document.getElementById("village").innerHTML = "";
    if (state === "New York") { city.innerHTML += "<option>White Plains</option>"; }
    else if (state === "Illinois") { city.innerHTML += "<option>Chicago</option>"; }
    else if (state === "Ohio") { city.innerHTML += "<option>Cleveland</option>"; }
}
function showCounty() {
    let city = document.getElementById("city").value;
    let county = document.getElementById("county");
    county.innerHTML = '<option value="">Select</option>';
    document.getElementById("village").innerHTML = "";
    if (city === "White Plains") { county.innerHTML += "<option>Westchester</option>"; }
    else if (city === "Chicago") { county.innerHTML += "<option>Cook</option>"; }
    else if (city === "Cleveland") { county.innerHTML += "<option>Cuyahoga</option>"; }
}
function showVillage() {
    let county = document.getElementById("county").value;
    let village = document.getElementById("village");
    village.innerHTML = '<option value="">Select</option>';
    if (county === "Westchester") { village.innerHTML += "<option>Scarsdale</option>"; }
    else if (county === "Cook") { village.innerHTML += "<option>Oak Park</option>"; }
    else if (county === "Cuyahoga") { village.innerHTML += "<option>Moreland Hills</option>"; }
}
