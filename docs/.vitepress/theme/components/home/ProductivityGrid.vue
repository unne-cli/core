<template>
  <section
    class="wrapper wrapper--ticks border-t grid grid-cols-1 lg:grid-cols-2 divide-x divide-y divide-stroke"
  >
    <div class="p-5 sm:p-10 flex flex-col gap-3">
      <h5>Complete self-hosting</h5>
      <p class="sm:max-w-[28rem] text-pretty">
        Run the server on your own machine. It needs no outside services and keeps everything in one SQLite database.
      </p>
    </div>
    <div class="p-5 sm:p-10 flex flex-col gap-3">
      <h5>Every client has limits</h5>
      <p class="max-w-[26rem] text-pretty">
        Tunnels, devices, traffic and tunnel types for each client. A revoked device is disconnected at once.
      </p>
    </div>
    <div class="p-5 sm:p-10 flex flex-col gap-3">
      <h5>Fast and small</h5>
      <p class="max-w-[26rem] text-pretty">
        Written in Rust. One program for the server and one for the client. All tunnels of a computer share one connection.
      </p>
    </div>
    <div class="p-5 sm:p-10 flex flex-col gap-3">
      <h5>macOS, Windows and Linux</h5>
      <p class="max-w-[26rem] text-pretty">
        The command line runs on all three as a system service. macOS and Windows also have a native <a class="text-primary underline decoration-stroke underline-offset-4" href="/app/">desktop app</a>.
      </p>
    </div>
  </section>
</template>
