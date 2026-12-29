<template>
  <section id="feature-http" class="wrapper border-t grid grid-cols-1 md:grid-cols-2 divide-x divide-nickel">
    <div class="px-5 py-6 md:p-10 flex flex-col justify-between gap-15">
      <div class="flex flex-col gap-5">
        <span class="text-grey text-xs font-mono uppercase tracking-wide">unne http</span>
        <h4 class="text-white">Websites and APIs on a subdomain</h4>
        <p class="text-white/70 text-base max-w-[25rem] text-pretty">
          Publish a local web server with one command and watch its requests in the terminal.
        </p>
        <ul class="checkmark-list">
          <li>Your own name with<code class="mx-1 outline-none bg-nickel/50 text-aqua">--subdomain</code></li>
          <li>HTTPS for visitors, by the server’s certificate</li>
          <li>WebSocket, and bodies of any size</li>
          <li>The visitor’s address in<code class="mx-1 outline-none bg-nickel/50 text-aqua">X-Forwarded-For</code></li>
        </ul>
      </div>
    </div>
    <div class="flex flex-col min-h-[22rem] sm:min-h-[30rem]">
      <div class="bg-feature pl-10 h-full flex flex-col justify-center overflow-clip">
        <div
          class="mr-5 sm:mr-10 px-5 py-6 relative bg-slate rounded-tl rounded-bl outline-1 outline-offset-[2px] outline-white/20 font-mono text-sm leading-[1.5rem] text-white whitespace-pre overflow-x-auto"
        ><div class="text-white">$ unne http 3000 --subdomain shop</div><div class="text-grey"> </div><div class="text-grey">  <span class="terminal-blue">https://shop.example.com</span>  -&gt;  localhost:3000</div><div class="text-grey"> </div><div class="text-grey">  Ctrl+C to stop</div><div class="text-grey"> </div><div class="text-grey">20:41:24  GET   /             <span class="text-zest">200</span>    12 ms</div><div class="text-grey">20:41:25  POST  /api/orders   <span class="text-zest">201</span>    38 ms</div><div class="text-grey">20:41:27  GET   /api/orders   <span class="text-zest">200</span>     8 ms</div></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bg-feature {
  background-image: url('@local-assets/backgrounds/http.jpg');
  background-size: cover;
  background-position: center;
}
</style>
