#import "../_shared/template.typ": r2c2-entry-list, multi-line-text, single-line-entry

#let education = [
  == Education
  #r2c2-entry-list(
    (
      entry-header-args: (
        top-left: [#text(weight: "medium")[Universidad Tecnológica del Centro de Veracruz]],
        top-right: [Apr 2026],
        bottom-left: [B.E. in Software Development and Management],
        bottom-right: [Cuitláhuac, Veracruz, Mexico],
      )
    ),
    (
      entry-header-args: (
        top-left: [#text(weight: "medium")[Universidad Tecnológica del Centro de Veracruz]],
        top-right: [Aug 2024],
        bottom-left: [Associate Degree (TSU) in Multiplatform Software Development],
        bottom-right: [Cuitláhuac, Veracruz, Mexico],
      ),

    ),
  )
]

#let languages = [
  == Languages
  #multi-line-text(
    single-line-entry([#text(weight: "medium")[Spanish:]], [Native], []),
    single-line-entry([#text(weight: "medium")[English:]], [B1+ (Technical proficiency)], [])
  )
]
