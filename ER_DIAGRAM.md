# Entity Relationship (ER) Diagram - Smart Home IoT Platform

The following Mermaid diagram outlines the complete database schema architecture, relationships, foreign key constraints, and collections used within MongoDB for the MERN Stack Smart Home Automation IoT Platform.

```mermaid
erDiagram
    USER ||--o{ DEVICE : "owns / configures"
    USER ||--o{ ROUTINE : "creates"
    USER ||--o{ GUEST_ACCESS_KEY : "issues host pass"
    USER ||--o{ SUBSCRIPTION : "subscribes to plan"
    USER ||--o{ AUDIT_LOG : "triggers actions"
    
    DEVICE ||--o{ ENERGY_LOG : "emits power telemetry"
    DEVICE }o--o{ GUEST_ACCESS_KEY : "permitted guest access"
    DEVICE }o--o{ ROUTINE : "automated rule target"

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string role "Admin | Resident | Guest"
        string phone
        string profilePicture
        string subscriptionTier "Basic | Pro | Enterprise"
        object securityPreferences
        date createdAt
    }

    DEVICE {
        ObjectId _id PK
        string name
        string type "light | fan | door | ac | camera | thermostat"
        string room "Living Room | Bedroom | Kitchen | Garage | Outdoor"
        object status "state, brightness, speed, targetTemp, isLocked, cameraFeedUrl"
        number energyWatts
        string connectionStatus "online | offline"
        ObjectId owner FK
        ObjectId[] permittedGuests FK
        string firmwareVersion
        date lastUpdated
    }

    ROUTINE {
        ObjectId _id PK
        string name
        string triggerType "time | sensor | manual"
        object triggerCondition "time, sensorType, operator, threshold"
        object[] actions "deviceId FK, command, value"
        ObjectId createdBy FK
        boolean isActive
        date lastExecuted
    }

    ENERGY_LOG {
        ObjectId _id PK
        ObjectId deviceId FK
        ObjectId userId FK
        string room
        number kwh
        number cost
        date timestamp
    }

    GUEST_ACCESS_KEY {
        ObjectId _id PK
        string accessCode UK
        string guestEmail
        string guestName
        ObjectId hostResident FK
        ObjectId[] permittedDevices FK
        string qrCodeDataUrl
        date validFrom
        date validUntil
        string status "active | expired | revoked"
        object[] accessLogs
    }

    SUBSCRIPTION {
        ObjectId _id PK
        ObjectId user FK
        string plan "Basic | Pro | Enterprise"
        string stripeCustomerId
        string stripeSubscriptionId
        number amount
        string status "active | canceled | past_due"
        date currentPeriodEnd
    }

    AUDIT_LOG {
        ObjectId _id PK
        ObjectId user FK
        string userName
        string userRole
        string action
        string category "SECURITY | DEVICE | FINANCE | SYSTEM | ROUTINE | GUEST"
        string details
        string ipAddress
        date timestamp
    }
```
