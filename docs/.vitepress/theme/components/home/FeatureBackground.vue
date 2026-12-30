<template>
  <section id="feature-background" class="wrapper border-t grid grid-cols-1 md:grid-cols-2 divide-x divide-nickel">
    <div class="px-5 py-6 md:p-10 flex flex-col justify-between gap-15">
      <div class="flex flex-col gap-5">
        <span class="text-grey text-xs font-mono uppercase tracking-wide">--background</span>
        <h4 class="text-white">Tunnels that stay open</h4>
        <p class="text-white/70 text-base max-w-[25rem] text-pretty">
          Save a tunnel in the background agent, and it opens every time the computer starts.
        </p>
        <ul class="checkmark-list">
          <li>A system service on Windows, macOS and Linux</li>
          <li>Starts before anyone signs in</li>
          <li>Tries again for as long as it takes</li>
          <li>Keeps the address of each tunnel</li>
        </ul>
      </div>
    </div>
    <div class="flex flex-col min-h-[22rem] sm:min-h-[30rem]">
      <div class="bg-feature pl-10 h-full flex flex-col justify-center overflow-clip">
        <div
          class="mr-5 sm:mr-10 px-5 py-6 relative bg-slate rounded-tl rounded-bl outline-1 outline-offset-[2px] outline-white/20 font-mono text-sm leading-[1.5rem] text-white whitespace-pre overflow-x-auto"
        ><div class="text-white">$ unne service install</div><div class="text-white">$ unne http 3000 --subdomain shop --background</div><div class="text-grey"> </div><div class="text-white">$ unne status</div><div class="text-grey">Online: anna at app.example.com:8443</div><div class="text-grey"> </div><div class="text-grey">  shop      <span class="terminal-blue">https://shop.example.com</span> -&gt; localhost:3000</div><div class="text-grey">  main-db   <span class="terminal-blue">tcp://app.example.com:20017</span> -&gt; localhost:5432</div></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bg-feature {
  background-image: url('@local-assets/backgrounds/config.jpg');
  background-size: cover;
  background-position: center;
}
</style>
