function weather(){
        document.getElementById("head1").innerHTML = '';
        document.getElementById("pressure").innerHTML='';
        document.getElementById("humidity").innerHTML = '';
        document.getElementById("err").innerHTML = '';
        let city=document.getElementById('city').value;
        const url = `https://api.weatherapi.com/v1/current.json?key=60f8a59fca3c4a91a4854155242512&q=${city}`;
        const fet = fetch(url);
        fet.then((response)=>{
            if(!response.ok)
                console.log(`${response.status}`)
            else
                return response.json()})
        .then((response)=>{
        try
        { data=response; 
            console.log(data)
            if(data==undefined){
                document.getElementById("err").innerHTML="No result found!"
            }
            else
            {
                document.getElementById("head1").innerHTML=data.current.temp_f+"℉"+"/ "+data.current.temp_c+"℃";
                document.getElementById("pressure").innerHTML="Pressurein bar: "+data.current.pressure_in+"°";
                document.getElementById("humidity").innerHTML="Huidity: "+data.current.humidity+"%";
        }
       }
        catch(err){
            document.write.getElementById("err").innerHTML="No result found! Try nearby city";
        }
    })
}