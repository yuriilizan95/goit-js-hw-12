import{a as d,S as p,i as a}from"./assets/vendor-BGqwtSVv.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const i of t.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function r(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function n(e){if(e.ep)return;e.ep=!0;const t=r(e);fetch(e.href,t)}})();const g="56849201-0cdd5977beeef4b4591a46b2e",h="https://pixabay.com/api/";function y(s){const o={key:g,q:s,image_type:"photo",orientation:"horizontal",safesearch:!0};return d.get(h,{params:o}).then(r=>r.data)}const b=new p(".gallery a",{captionsData:"alt",captionDelay:250}),l=document.querySelector(".gallery"),u=document.querySelector(".loader");function L(s){const o=s.map(({webformatURL:r,largeImageURL:n,tags:e,likes:t,views:i,comments:f,downloads:m})=>`
    <li class="gallery-item">
    <a class="gallery-link" href="${n}">
       <img class="gallery-image" src="${r}" alt="${e}"/>
    </a>
    <div class="info">
    <p class="info-item"><b>Likes</b> ${t}</p>
    <p class="info-item"><b>Views</b> ${i}</p>
    <p class="info-item"><b>Comments</b> ${f}</p>
    <p class="info-item"><b>Downloads</b> ${m}</p>

    </div>
    </li>
    `).join("");l.innerHTML=o,b.refresh()}function S(){l.innerHTML=""}function w(){u.classList.remove("is-hidden")}function P(){u.classList.add("is-hidden")}const c=document.querySelector(".form");c.addEventListener("submit",s=>{s.preventDefault();const o=s.currentTarget.elements["search-text"].value.trim();if(!o){a.warning({message:"Please enter a search query!",position:"topRight"});return}S(),w(),y(o).then(r=>{if(!r.hits||r.hits.length===0){a.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}L(r.hits)}).catch(r=>{console.error(r),a.error({message:"Something went wrong. Please try again later!",position:"topRight"})}).finally(()=>{P(),c.reset()})});
//# sourceMappingURL=index.js.map
