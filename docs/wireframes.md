# ALCHEConnect Low-Fidelity Wireframes

These wireframes show the planned content hierarchy and user controls, not final colours or exact spacing. They represent the current six-page project structure and can be updated after usability feedback.

## Shared desktop navigation

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ ALCHE-Connect       Home   Explore   Register   About      My Activities (0) │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 1. Home

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Shared navigation                                                           │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│                         WELCOME / PROJECT PURPOSE                            │
│                 [ Search clubs, events and activities... ]                  │
│                    [ Explore ] [ My Shortlist ] [ Register ]                │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ CAMPUS HIGHLIGHTS                                                           │
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐              │
│ │ Upcoming events │  │ Campus news     │  │ Important dates │              │
│ └─────────────────┘  └─────────────────┘  └─────────────────┘              │
├──────────────────────────────────────────────────────────────────────────────┤
│ FEATURED ACTIVITIES                                                         │
│ ┌────────────────────┐ ┌────────────────────┐ ┌────────────────────┐       │
│ │ Activity card      │ │ Activity card      │ │ Activity card      │       │
│ │ title, details     │ │ title, details     │ │ title, details     │       │
│ │ [Details] [Save]   │ │ [Details] [Save]   │ │ [Details] [Save]   │       │
│ └────────────────────┘ └────────────────────┘ └────────────────────┘       │
│                         [ Browse all activities ]                           │
├──────────────────────────────────────────────────────────────────────────────┤
│ How it works / campus information / student voices / FAQ                    │
├──────────────────────────────────────────────────────────────────────────────┤
│ Footer                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 2. Explore

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Shared navigation                                                           │
├──────────────────────────────────────────────────────────────────────────────┤
│ Explore Activities                                                         │
│ Find a community and discover opportunities                                │
│                                                                              │
│ [ Search activities... ] [ Category v ] [ Sort by v ] [ Clear filters ]    │
│ 6 activities found                                                          │
│                                                                              │
│ ┌──────────────────────┐ ┌──────────────────────┐ ┌──────────────────────┐ │
│ │ Category / location  │ │ Category / location  │ │ Category / location  │ │
│ │ Activity title       │ │ Activity title       │ │ Activity title       │ │
│ │ Short description    │ │ Short description    │ │ Short description    │ │
│ │ Schedule             │ │ Schedule             │ │ Schedule             │ │
│ │ [Details] [Save]     │ │ [Details] [Save]     │ │ [Details] [Save]     │ │
│ └──────────────────────┘ └──────────────────────┘ └──────────────────────┘ │
│                                                                              │
│ More activity cards...                     [Live result count / empty state]│
├──────────────────────────────────────────────────────────────────────────────┤
│ Accessible action status / Footer                                           │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 3. Activity Details

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Shared navigation                                                           │
├──────────────────────────────────────────────────────────────────────────────┤
│ [← Back to Explore]                                                         │
│                                                                              │
│ ┌──────────────────────────────────────────────────────────────────────────┐ │
│ │ Category                                                                  │ │
│ │ Activity title                                                            │ │
│ │ Normalised activity description                                           │ │
│ │                                                                          │ │
│ │ Schedule     Day and time                                                 │ │
│ │ Venue        Campus location                                              │ │
│ │ Vibe         Who the activity is for                                     │ │
│ │ Perks        What participants can expect                                │ │
│ │ Tags         Related keywords                                             │ │
│ │                                                                          │ │
│ │ [ Add to My Activities ]   [ Register Interest ]                         │ │
│ └──────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│ Accessible action status / Footer                                           │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 4. Register Interest

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Shared navigation                                                           │
├──────────────────────────────────────────────────────────────────────────────┤
│                     ┌──────────────────────────────────┐                   │
│                     │ Register Your Interest           │                   │
│                     │                                  │                   │
│                     │ Selected activity                │                   │
│                     │ Title / category / time / venue  │                   │
│                     │                                  │                   │
│                     │ Full name       [______________]  │                   │
│                     │                 [Name error]      │                   │
│                     │ Institutional   [______________]  │                   │
│                     │ email           [Email error]     │                   │
│                     │ Student ID      [______________]  │                   │
│                     │                 [ID error]        │                   │
│                     │ Cohort          [______________]  │                   │
│                     │                 [Cohort error]   │                   │
│                     │ [ Register Interest ]             │                   │
│                     │ Local confirmation / feedback    │                   │
│                     └──────────────────────────────────┘                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ Footer                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 5. My Activities

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Shared navigation                                                           │
├──────────────────────────────────────────────────────────────────────────────┤
│ My Activities — Your personal shortlist                                     │
│ 2 saved activities                                                         │
│                                                                              │
│ ┌──────────────────────────┐  ┌──────────────────────────┐                 │
│ │ Category / activity      │  │ Category / activity      │                 │
│ │ Description / schedule   │  │ Description / schedule   │                 │
│ │ [Details] [Remove]       │  │ [Details] [Remove]       │                 │
│ └──────────────────────────┘  └──────────────────────────┘                 │
│                                                                              │
│ If empty: “No saved activities yet” + [Explore activities]                  │
│ Accessible action status                                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ Footer                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 6. About and Contact

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Shared navigation                                                           │
├──────────────────────────────────────────────────────────────────────────────┤
│                         About ALCHEConnect                                  │
│                     Short description of the portal                         │
├──────────────────────────────────────────────────────────────────────────────┤
│ THE TEAM                                                                     │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐            │
│ │ Portrait    │ │ Portrait    │ │ Portrait    │ │ Portrait    │            │
│ │ Name / role │ │ Name / role │ │ Name / role │ │ Name / role │            │
│ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘            │
├──────────────────────────────────────────────────────────────────────────────┤
│ ACCREDITATION & CREDITS                                                      │
│ Sources, assets, standards and attribution                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ CONTACT                                                                      │
│ ┌────────────────────────────┐  ┌─────────────────────────────────────────┐ │
│ │ Campus contact information │  │ Name [____________] Email [___________] │ │
│ │ Local-only form notice     │  │ Message [_____________________________] │ │
│ │                            │  │ [ Send Message ]                         │ │
│ └────────────────────────────┘  └─────────────────────────────────────────┘ │
├──────────────────────────────────────────────────────────────────────────────┤
│ Footer                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

## Mobile adaptation

At narrow viewport widths, the shared navigation opens as a menu and the main content becomes a single-column flow. Search and form controls use the available width; activity cards stack; team portraits use a two-column grid; and the contact information and form stack vertically.

```text
┌─────────────────────────┐
│ ALCHE-Connect       [☰] │
├─────────────────────────┤
│ Page title              │
│ Intro text              │
│ [ Search / input       ]│
│ [ Filter or select     ]│
│                         │
│ ┌─────────────────────┐ │
│ │ Card / selected     │ │
│ │ activity / content  │ │
│ │ [Primary action]    │ │
│ └─────────────────────┘ │
│                         │
│ More stacked content    │
├─────────────────────────┤
│ Footer                  │
└─────────────────────────┘
```
