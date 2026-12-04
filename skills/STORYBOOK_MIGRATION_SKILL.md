# Skill: Storybook Migration

Use this skill when migrating a component from the flat/shared file structure to its own folder with a Storybook page.

## Before you start

1. Read `STORYBOOK_MIGRATION.md` in full.
2. Read the component implementation file.
3. Read the existing doc page (`.tsx`) for the component.

Do not write any code until you have done all three.

## Tasks

1. **Create a dedicated folder** for the component, following the folder structure convention in `STORYBOOK_MIGRATION.md`. Move the component file into it.

2. **Create a Storybook page** inside the same folder. Use the existing doc page as the content source — migrate its content into Storybook format. Do not write new documentation from scratch.

3. **Update barrel exports** — find the `index.ts` file(s) that previously exported the component and update the import path to reflect the new location.

4. **Update import paths** — search the codebase for all files that import the component directly and update them to the new path.

## Constraints

- Do not modify the component's logic or props.
- If anything conflicts with `STORYBOOK_MIGRATION.md` or is ambiguous, flag it instead of making an assumption.
