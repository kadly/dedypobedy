import * as React from "react"

// Код сайта в GoatCounter. Можно переопределить при сборке:
// GATSBY_GOATCOUNTER_CODE=... npm run build
const SITE_CODE = process.env.GATSBY_GOATCOUNTER_CODE || "kadly"

export const onRenderBody = ({ setPostBodyComponents }) => {
  // Локальная разработка и тестовые сборки не должны попадать в статистику.
  if (process.env.NODE_ENV !== "production") return

  setPostBodyComponents([
    <script
      key="goatcounter"
      async
      src="https://gc.zgo.at/count.js"
      data-goatcounter={`https://${SITE_CODE}.goatcounter.com/count`}
    />
  ])
}
