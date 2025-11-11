let title=document.getElementById('title');
let image=document.getElementById("image");
let descr=document.getElementById("descr");
let readmore=document.getElementById('readmore');
let likeb=document.getElementById('likeb');
let light=document.getElementById('light');
let likeunlike=document.getElementById('likeunlike');
let likebtn=document.getElementById('likebtn');
let getnews=document.getElementById("getnews");
let previous=document.getElementById('previous');
let next=document.getElementById('next');

let data= async ()=>
{
    let info= await fetch("https://newsdata.io/api/1/latest?apikey=pub_1e584d2fa8954932b6584569c177df8a&q=india");
    let res= await info.json();
    console.log(res);
    let n=0;
    if (n==0)
    {
        previous.style.visibility="hidden";
    }
    else 
    {
        previous.style.visibility="visible";
    }
    
    next.addEventListener('click',() =>
    {
        n+=1;
        if (n==0)
    {
        previous.style.visibility="hidden";
    }
    else 
    {
        previous.style.visibility="visible";
    }
        title.innerText=res.results[n].title;
    descr.innerText=res.results[n].description;
    image.innerHTML= `<img src="${res.results[n].image_url}" id='imag'>`  // i have applied css to this "imag" from external css
    readmore.innerHTML=`<a href="${res.results[n].link}"><button id="newbtn">read more</button></a></div>`
    }
    )
    previous.addEventListener('click', () =>
    {
        n-=1;
        if (n==0)
    {
        previous.style.visibility="hidden";
    }
    else 
    {
        previous.style.visibility="visible";
    }
        title.innerText=res.results[n].title;
    descr.innerText=res.results[n].description;
    image.innerHTML= `<img src="${res.results[n].image_url}" id='imag'>`  // i have applied css to this "imag" from external css
    readmore.innerHTML=`<a href="${res.results[n].link}"><button id="newbtn">read more</button></a></div>`
    })
    title.innerText=res.results[n].title;
    descr.innerText=res.results[n].description;
    image.innerHTML= `<img src="${res.results[n].image_url}" id='imag'>`  // i have applied css to this "imag" from external css
    readmore.innerHTML=`<a href="${res.results[n].link}"><button id="newbtn">read more</button></a></div>`
}

// entire next function is for like button, does not play a functional role
light.addEventListener('click',
    ()=>
    {
        console.log('button clicked');
        if (light.innerHTML==`<img src="like_light.png" class="im">`)
            {
                light.innerHTML=`<img src="like_dark.png" class="im">`;
            }
        else
        {
            light.innerHTML=`<img src="like_light.png" class="im"></img>`;
        }

    }
)

// getnews.addEventListener('click', ()=>
// {
//     getnews.innerText="next news"; //once we fetch news first time , it shows next news from next time onwards
//     data();
// })

data();