<template>
  <section
    class="wrapper border-t grid grid-rows-3 lg:grid-rows-1 lg:grid-cols-3 lg:h-80 divide-y lg:divide-y-0 lg:divide-x"
  >
    <div class="p-5 lg:p-10 flex flex-col justify-between">
      <div class="flex flex-col gap-3 h-30 lg:h-auto">
        <h5>HTTP & TCP tunnels</h5>
        <p>
          Publish websites and APIs on a subdomain. Databases, SSH, remote desktop and other services get a port.
        </p>
      </div>
      <div class="flex flex-wrap gap-2">
        <code>unne http</code>
        <code>unne postgres</code>
        <code>unne ssh</code>
      </div>
    </div>
    <div class="p-5 lg:p-10 flex flex-col justify-between">
      <div class="flex flex-col gap-3 h-30 lg:h-auto">
        <h5>Open from the start</h5>
        <p>A system service keeps saved tunnels open, from the moment the computer starts and before anyone signs in.</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <code>--background</code>
        <code>unne status</code>
        <code>unne service</code>
      </div>
    </div>
    <div class="p-5 lg:p-10 flex flex-col justify-between">
      <div class="flex flex-col gap-3 h-30 lg:h-auto">
        <h5>Sign in with a code</h5>
        <p>Type the code from the terminal on the website. There is no token to copy, and a sign-in works on one computer.</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <code>unne login</code>
      </div>
    </div>
  </section>
</template>
