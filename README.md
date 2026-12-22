# MOD20 Types

Shared TypeScript type definitions for the MOD20 tabletop RPG system manager.

## Overview

A types-only package (no runtime code) shared by the API backend (`mod20_api`) and the React frontend (`mod20_client`). Entities come in two shapes: an `*Input` type for requests, with references as ids, and a `*Type` for API responses, with references populated.

## Types

**Systems**
- **SystemType** - A game system: labels, introduction, gameplay settings and guide
- **SystemGameplay** - Max level, proficiency bonus, hit point ability, multiclassing, currencies, units, abilities, skills, languages and starting languages
- **SystemIntroduction**, **SystemGuide** - The system's introduction and GM guide sections
- **SystemCharacterType** - The roles and races a system offers characters
- **SystemNavigationType** - The public navigation for a system
- **SystemListItemType** - Items of a system's lists (creature types, sizes, damage types, conditions, weapon, armor and tool proficiencies, feat and language categories, ...)
- **AbilityType**, **SkillType**, **LanguageType** - A system's abilities, skills and languages

**Character options**
- **RoleType**, **SubroleType** - Roles (classes) with class table columns, multiclassing and starting equipment, and their subroles
- **RaceType**, **TraitType** - Races with senses, movement, defenses, lineages, lore and trait links, and the shared traits
- **BackgroundType** - Backgrounds (2024): ability score increase, feat grants, proficiencies and starting equipment
- **FeatType** - Feats with categories, prerequisites and an optional ability score increase
- **FeatureType** - Features of roles, subroles, feats and backgrounds: uses, choices, grants and weapon mastery
- **TrackType** - Tracks such as Exhaustion, with thresholds

**Shared building blocks**
- **ProficiencyGrant** - Skill, weapon, armor, tool and language proficiencies, fixed or chosen
- **FeatGrant** - Feats granted outright or chosen from categories
- **AbilityScoreIncrease** - Points added to ability scores (feats, backgrounds)
- **ScalingAmount** - Amounts that are fixed or follow an ability modifier, a class table column or the level
- **StartingEquipment** - Options of items and money to choose from
- **EquipmentType** - Weapons, armor, tools, gear and packs

**Media and accounts**
- **ImageType**, **PdfType**, **DownloadableFileType** - Media library images and PDFs, and character sheets
- **UserType** - Users and their access level (user, guide, admin)
- **ContextType** - The shape of the client's data providers

## Usage

```typescript
import { SystemType, RaceType, RoleInput } from '@mod20/types';
```

The API resolves the package with a tsconfig path, and the client with a Vite alias and a tsconfig path, both to `../mod20_types`.

## License

MIT License
