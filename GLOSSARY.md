# Decision Board

A read-only dispatcher workspace for Dynamics 365 Field Service that ranks unscheduled work and shows where technician coverage exists.

## Language

**Decision Board**:
The product: a single read-only page that helps a dispatcher decide what to schedule next.
_Avoid_: Command Center, ConvergenceCommandCenter (legacy deployment identifier only)

**Dispatcher**:
An employee of Q Space who uses the Decision Board to rank and monitor work but never schedules or edits it.
_Avoid_: Scheduler, planner

**Q Space**:
The independent service provider in the Toronto demo. It employs the dispatcher and technicians, manages the Central, East and West service territories, and performs work for multiple customer companies.
_Avoid_: Customer, account, tenant

**Service Provider**:
The organization delivering field service. In this demo, the Service Provider is Q Space.
_Avoid_: Customer, service account

**Customer Company**:
A company that requests and receives service from Q Space. In Dataverse, each Customer Company is represented by an `Account`.
_Avoid_: Service Provider, Q Space

**Eligible**:
A technician who has the required skill and works the work order's territory. Says nothing about availability.
_Avoid_: Available, qualified
