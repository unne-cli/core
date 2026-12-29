<template>
  <section id="feature-webhooks" class="wrapper border-t grid grid-cols-1 md:grid-cols-2 divide-x divide-nickel">
    <div class="px-5 py-6 md:p-10 flex flex-col justify-between gap-15">
      <div class="flex flex-col gap-5">
        <span class="text-grey text-xs font-mono uppercase tracking-wide">webhooks</span>
        <h4 class="text-white">Webhooks without a running computer</h4>
        <p class="text-white/70 text-base max-w-[25rem] text-pretty">
          The server answers other services at once, keeps their requests, and passes them on to your tunnel.
        </p>
        <ul class="checkmark-list">
          <li>An answer of your choice</li>
          <li>Requests kept for up to 30 days</li>
          <li>Send a kept request to the tunnel again</li>
          <li>An address that does not change</li>
        </ul>
      </div>
    </div>
    <div class="flex flex-col min-h-[22rem] sm:min-h-[30rem]">
      <div class="bg-feature pl-10 h-full flex flex-col justify-center overflow-clip">
        <div
          class="mr-5 sm:mr-10 px-5 py-6 relative bg-slate rounded-tl rounded-bl outline-1 outline-offset-[2px] outline-white/20 font-mono text-sm leading-[1.5rem] text-white whitespace-pre overflow-x-auto"
        ><div class="text-white">$ curl -X POST https://hooks.example.com/qnmj7z34…/order \</div><div class="text-white">       -d '{"order": 7}'</div><div class="text-grey"> </div><div class="text-zest">{"ok":true}</div><div class="text-grey"> </div><div class="text-grey">Passed on to <span class="terminal-blue">shop.example.com</span>, answered <span class="text-zest">200</span></div></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bg-feature {
  background-image: url('@local-assets/backgrounds/inspect.jpg');
  background-size: cover;
  background-position: center;
}
</style>
