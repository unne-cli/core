<template>
  <section id="feature-tcp" class="wrapper border-t grid grid-cols-1 md:grid-cols-2 divide-x divide-nickel">
    <div class="px-5 py-6 md:p-10 flex flex-col justify-between gap-15">
      <div class="flex flex-col gap-5">
        <span class="text-grey text-xs font-mono uppercase tracking-wide">unne tcp</span>
        <h4 class="text-white">A port for everything else</h4>
        <p class="text-white/70 text-base max-w-[25rem] text-pretty">
          Databases, SSH, remote desktop, or any other TCP service.
        </p>
        <ul class="checkmark-list">
          <li>PostgreSQL, MySQL, Oracle and Redis</li>
          <li>SSH and Windows remote desktop</li>
          <li>The same port with<code class="mx-1 outline-none bg-nickel/50 text-aqua">--port</code></li>
          <li>Administrators decide who may open which type</li>
        </ul>
      </div>
    </div>
    <div class="flex flex-col min-h-[22rem] sm:min-h-[30rem]">
      <div class="bg-feature pl-10 h-full flex flex-col justify-center overflow-clip">
        <div
          class="mr-5 sm:mr-10 px-5 py-6 relative bg-slate rounded-tl rounded-bl outline-1 outline-offset-[2px] outline-white/20 font-mono text-sm leading-[1.5rem] text-white whitespace-pre overflow-x-auto"
        ><div class="text-white">$ unne postgres --port 20017</div><div class="text-grey"> </div><div class="text-grey">  <span class="terminal-blue">tcp://app.example.com:20017</span>  -&gt;  localhost:5432</div><div class="text-grey"> </div><div class="text-grey">  Ctrl+C to stop</div><div class="text-grey"> </div><div class="text-white">$ psql -h app.example.com -p 20017</div></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bg-feature {
  background-image: url('@local-assets/backgrounds/tcp.jpg');
  background-size: cover;
  background-position: center;
}
</style>
