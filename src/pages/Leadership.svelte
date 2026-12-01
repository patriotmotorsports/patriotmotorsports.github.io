<main class="content">
  <br /><br />
  <section class="section">
    <div class="img">
      <img src="/leadership/President.jpg" alt="President" />
    </div>
    <div class="text" style="text-align:left;">
      <h1>Adriano Ruiz Yanez</h1>
      <h3>President</h3>
    </div>
  </section>
  <section class="section">
    <div class="text" style="text-align:right;">
      <h1>Zach Sprouse</h1>
      <h3>Vice President</h3>
    </div>
    <div class="img">
      <img src="/leadership/VicePresident.jpg" alt="Vice President" />
    </div>
  </section>
  <section class="section">
    <div class="img">
      <img src="/leadership/Treasurer.jpg" alt="Treasurer" />
    </div>
    <div class="text" style="text-align:left;">
      <h1>Narayana Sundarrajan</h1>
      <h3>Treasurer</h3>
    </div>
  </section>
  <section class="section">
    <div class="text" style="text-align:right;">
      <h1>Anijith Short</h1>
      <h3>Secretary</h3>
    </div>
    <div class="img">
      <img src="/leadership/Secretary.jpg" alt="Secretary" />
    </div>
  </section>

  <section class="section">
    <div class="img">
      <img src="/leadership/ChassisTeamLead.jpg" alt="Chassis Team Lead Cory" />
    </div>
    <div class="text">
      <h1>Cory Jacob Maddamma</h1>
      <h3>Chassis Team Lead and</h3>
    </div>
  </section>

  <section class="section">
    <div class="text">
      <h1>David Pearlstein</h1>
      <h3>Chassis Team Lead</h3>
    </div>
    <div class="img">
      <img src="/leadership/ChassisTeamLead2.jpg" alt="Chassis Team Lead David" />
    </div>
  </section>
  <section class="section">
    <div class="img">
      <img
        src="/leadership/PowertrainTeamLead.jpg"
        alt="Powertrain Team Lead"
      />
    </div>
    <div class="text">
      <h1>Tommy Nguyen</h1>
      <h3>Powertrain Team Lead</h3>
    </div>
  </section>
  <section class="section">
    <div class="text">
      <h1>William Sanger</h1>
      <h3>Electrical Team Lead</h3>
    </div>
    <div class="img">
      <img
        src="/leadership/ElectricalTeamLead.jpg"
        alt="Electrical Team Lead"
      />
    </div>
  </section>
  <section class="section">
    <div class="img">
      <img
        src="/leadership/CapstoneTeamLead.jpg"
        alt="Electrical Team Lead"
      />
    </div>
    <div class="text">
      <h1>Finnegan Cesario-mckeon</h1>
      <h3>Capstone Team Lead</h3>
    </div>
  </section>
</main>

<style>
  section {
    padding: 32px 20vw;
    display: flex;
    justify-content: space-between;
  }

  section .img {
    width: 50%;
    box-sizing: border-box;
  }
  section .img img {
    width: 100%;
    aspect-ratio: 1/1;
    height: auto;
    border-radius: 8px;
  }

  section .text h3 {
    font-weight: 600;
  }
  section .text {
    padding: 16px;
  }
  @media only screen and (max-width: 800px) {
    section {
      flex-direction: column;
      margin-bottom: 32px;
    }
    section .img {
      order: -1;
      top: 0;
      width: 100%;
    }
    section .text {
      text-align: left !important;
    }

    section::after {
      content: " ";
      width: 100%;
      border-top: 2px solid;
    }
  }
</style>
