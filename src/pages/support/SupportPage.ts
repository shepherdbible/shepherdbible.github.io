
import type { Page } from "../../types";
import "./SupportPage.css";

export class SupportPage implements Page {
  render(): string {
    return `
      <main class="donate-page">
        <section class="donate-hero">
          <div class="donate-content">
            <span class="donate-eyebrow">
              SUPPORT SHEPHERD BIBLE
            </span>

            <h1>Help Shepherd Bible Grow</h1>

            <p class="donate-intro">
              Your voluntary contribution supports the development
              of Shepherd Bible, new Bible translations, useful
              features, and ongoing improvements.
            </p>

            <div class="donate-card">
              <div class="donate-card-icon" aria-hidden="true">♥</div>

              <h2>Make a Contribution</h2>

              <p class="donate-description">
                Choose your contribution amount on PayPal.
                Every contribution, big or small, is appreciated.
              </p>

              <form
                class="paypal-donate-container"
                action="https://www.paypal.com/ncp/payment/LXXSHTYJPJSVS"
                method="post"
                target="_blank"
                rel="noopener"
              >
                <button class="paypal-donate-button" type="submit">Donate Now</button>
                <img src="https://www.paypalobjects.com/images/Debit_Credit_APM.svg" alt="Accepted payment methods" />
                <div class="paypal-donate-brand">
                  Powered by
                  <img src="https://www.paypalobjects.com/paypal-ui/logos/svg/paypal-wordmark-color.svg" alt="PayPal" />
                </div>
              </form>

              <p class="donate-secure-note">
                Payments are processed securely through PayPal.
              </p>
            </div>

           <p class="donate-thank-you">
  Thank you for supporting Shepherd Bible.
</p>
          </div>
        </section>
      </main>
    `;
  }
}
