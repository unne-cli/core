<template>
  <section id="feature-website" class="wrapper border-t grid grid-cols-1 md:grid-cols-2 divide-x divide-nickel">
    <div class="px-5 py-6 md:p-10 flex flex-col justify-between gap-15">
      <div class="flex flex-col gap-5">
        <span class="text-grey text-xs font-mono uppercase tracking-wide">website</span>
        <h4 class="text-white">A website for clients and administrators</h4>
        <p class="text-white/70 text-base max-w-[25rem] text-pretty">
          Everything that is open right now, and who may open what.
        </p>
        <ul class="checkmark-list">
          <li>Clients, limits and tunnel types</li>
          <li>Devices you can revoke at once</li>
          <li>Reserved addresses with a password or a list of networks</li>
          <li>Tunnels started from the website, if the computer allows it</li>
        </ul>
      </div>
    </div>
    <div class="flex flex-col min-h-[22rem] sm:min-h-[30rem]">
      <div class="bg-feature pl-10 h-full flex flex-col justify-center overflow-clip">
        <div
          class="mr-5 sm:mr-10 px-5 py-6 relative bg-slate rounded-tl rounded-bl outline-1 outline-offset-[2px] outline-white/20 font-mono text-sm leading-[1.5rem] text-white whitespace-pre overflow-x-auto"
        ><div class="text-white">$ unne login app.example.com</div><div class="text-grey"> </div><div class="text-grey">Your code:  <span class="terminal-blue">K7QM-4XWP</span></div><div class="text-grey"> </div><div class="text-grey">Type it in at  https://app.example.com/activate</div><div class="text-grey"> </div><div class="text-zest">Signed in to app.example.com:8443 as anna.</div><div class="text-grey"> </div><div class="text-white">$ unne remote-control localhost</div><div class="text-grey">The site can publish services of this computer.</div></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bg-feature {
  background-image: url('@local-assets/backgrounds/options.jpg');
  background-size: cover;
  background-position: center;
}
</style>
