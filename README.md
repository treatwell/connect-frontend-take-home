# Connect Frontend Take-Home

Thanks for taking the time to complete this exercise. We use it to understand how you
approach product decisions, frontend architecture, tradeoffs, and communication.

The challenge is fairly easy, nothing you haven't done before, and the focus is in understanding
how you think, what is your approach, what do you consider a priority, 
and the way you take technical decisions with the product and users in mind and
how you communicate these to stakeholders.

## The Brief

You are building a frontend for salon staff that exposes a list of clients and allows the
user to add a new client.

A backend API is provided. Your job is to build a small, thoughtful interface that a salon
owner or staff member would actually want to use during their day.

The required scope is deliberately small: show the existing clients and support creating a
new one. Within that scope, what you choose to show, how you structure the experience, and
the decisions you make along the way are the point of the exercise.

## What To Build

Use the provided API to create a frontend experience for salon staff. The required scope is:

- Show the existing list of clients.
- Allow the user to add a new client.
- Handle loading, error, and validation states thoughtfully.
- Any other features you can think of?

You can decide how much context to show in the list, how the creation flow should work, how
to handle empty states, and what polish matters most for a real salon workflow. A focused,
coherent experience is usually better than a broad but shallow one. Please include enough in
your submission for us to understand:

- How a salon staff member would use the list and add-client flow during their day.
- What product and technical decisions you made within the scope.
- What you would improve with more time.

There are no restrictions on libraries or tools. You can use this scaffold as-is, extend it,
or replace it entirely. If you do replace it, please keep the project easy for us to install,
run, and review.

## What We Are Looking For

- **User Experience:** A clean, intuitive interface that fits the day-to-day salon workflow.
- **Product Judgment:** Thoughtful decisions about what to prioritise and what to leave out.
- **Component Composition:** Modular, reusable components with clear responsibilities.
- **State Management & Caching:** Efficient and understandable handling of API data and application state.
- **Error & Loading States:** Graceful handling of slow requests, empty states, and failures.
- **Code Quality:** Clean, tested, well-structured, maintainable TypeScript and React code.
- **Communication:** Clear explanation of your reasoning, tradeoffs, and next steps.
- **AI Usage:** Prompt, context, setup, agents/skills, methodology, human judgement.

## AI Usage

Usage of AI agents is encouraged. If you use AI, we are interested in how you collaborated with it:
the prompts or chat history, where it influenced your design, implementation, or debugging
decisions, and where you chose to accept, reject, or adapt its suggestions.

We will challenge you on the decisions you made during the follow-up conversation. If you
offload the entire exercise to AI and do not understand the approaches taken, 
you may struggle to answer our questions.

## Follow-Up Call

After submission, we will schedule a 90 minutes call with two frontend or fullstack engineers.
You should be ready to:

- Walk us through the product experience you built.
- Explain your technical choices and tradeoffs.
- Discuss how you handled API data, loading states, errors, and testing.
- Talk through what you would do next with more time.
- Answer questions about specific parts of the implementation.

## Getting Started

Install and start the backend API:

```sh
cd server
yarn install
yarn dev
```

The API will be available at [http://localhost:3001](http://localhost:3001).

In a second terminal, install and start the frontend:

```sh
cd client
yarn install
yarn dev
```

The app will be available at [http://localhost:5004](http://localhost:5004).

Run frontend checks:

```sh
cd client
yarn test
yarn lint
```

## Provided API

The backend stores data in memory and resets when the server restarts. It includes seeded
client data and exposes these JSON endpoints:

- `GET /clients`
- `POST /clients`

`GET /clients` and `POST /clients` intentionally include random latency and occasional
server errors so your frontend can demonstrate loading and error states. Check that this is working.

## Submission Guidance

Please submit your solution with:

- Clear instructions for running the app.
- A short note describing what you built and why.
- Any assumptions you made about the API, user workflow, or product scope.
- Anything you would improve or complete with more time.
- AI instructions, prompt, skills or chat history, if you used AI and are comfortable sharing it.
