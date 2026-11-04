# Decision Board

A read-only dispatcher workspace for Dynamics 365 Field Service that ranks unscheduled work and shows where technician coverage exists.

## Language

**Decision Board**:
The product: a single read-only page that helps a dispatcher decide what to schedule next.
_Avoid_: Command Center, ConvergenceCommandCenter (legacy deployment identifier only)

**Dispatcher**:
The sole user of the Decision Board, who ranks and monitors work but never schedules or edits it.
_Avoid_: Scheduler, planner

**Eligible**:
A technician who has the required skill and works the work order's territory. Says nothing about availability.
_Avoid_: Available, qualified
