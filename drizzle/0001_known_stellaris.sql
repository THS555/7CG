CREATE TABLE `advances` (
	`id` int AUTO_INCREMENT NOT NULL,
	`brokerName` varchar(255) NOT NULL,
	`brokerEmail` varchar(320),
	`brokerPhone` varchar(20),
	`commissionValue` decimal(15,2) NOT NULL,
	`propertyType` enum('land','construction') NOT NULL,
	`taxRate` decimal(5,2) NOT NULL,
	`advanceValue` decimal(15,2) NOT NULL,
	`advanceDate` date NOT NULL,
	`expectedReceiptDate` date NOT NULL,
	`paymentDate` date,
	`status` enum('open','overdue','paid','cancelled') NOT NULL DEFAULT 'open',
	`contractUrl` varchar(1024),
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `advances_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `auditLog` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`action` varchar(100) NOT NULL,
	`entityType` varchar(100) NOT NULL,
	`entityId` int,
	`changes` longtext,
	`ipAddress` varchar(45),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `auditLog_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `documents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`formId` int,
	`advanceId` int,
	`fileName` varchar(255) NOT NULL,
	`fileUrl` varchar(1024) NOT NULL,
	`fileType` varchar(50),
	`fileSize` int,
	`documentType` varchar(100),
	`uploadedBy` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `documents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `financialMovements` (
	`id` int AUTO_INCREMENT NOT NULL,
	`type` enum('income','expense','distribution') NOT NULL,
	`category` varchar(100) NOT NULL,
	`description` text NOT NULL,
	`value` decimal(15,2) NOT NULL,
	`relatedAdvanceId` int,
	`relatedFormId` int,
	`movementDate` date NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `financialMovements_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `formSignatures` (
	`id` int AUTO_INCREMENT NOT NULL,
	`formId` int NOT NULL,
	`participantId` int NOT NULL,
	`signed` boolean NOT NULL DEFAULT false,
	`signedAt` timestamp,
	`ipAddress` varchar(45),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `formSignatures_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fundSettings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`quotaValue` decimal(15,2) NOT NULL DEFAULT '5000.00',
	`landTaxRate` decimal(5,2) NOT NULL DEFAULT '5.00',
	`constructionTaxRate` decimal(5,2) NOT NULL DEFAULT '15.00',
	`fundName` varchar(255) NOT NULL DEFAULT 'Fundo de Investimento 7 CG',
	`fundDescription` text,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fundSettings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `investmentForms` (
	`id` int AUTO_INCREMENT NOT NULL,
	`formType` enum('destination','return') NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` longtext,
	`totalValue` decimal(15,2) NOT NULL,
	`status` enum('draft','pending_signatures','signed','archived') NOT NULL DEFAULT 'draft',
	`createdBy` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`completedAt` timestamp,
	CONSTRAINT `investmentForms_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`type` enum('overdue_advance','pending_signature','distribution','system') NOT NULL,
	`title` varchar(255) NOT NULL,
	`message` text NOT NULL,
	`relatedEntityId` int,
	`read` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`readAt` timestamp,
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `participants` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320),
	`phone` varchar(20),
	`cpf` varchar(14),
	`totalQuotas` int NOT NULL DEFAULT 0,
	`entryDate` date NOT NULL,
	`exitDate` date,
	`status` enum('active','inactive','pending') NOT NULL DEFAULT 'active',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `participants_id` PRIMARY KEY(`id`),
	CONSTRAINT `participants_cpf_unique` UNIQUE(`cpf`)
);
--> statement-breakpoint
CREATE TABLE `profitDistributionDetails` (
	`id` int AUTO_INCREMENT NOT NULL,
	`distributionId` int NOT NULL,
	`participantId` int NOT NULL,
	`quotasHeld` int NOT NULL,
	`profitAmount` decimal(15,2) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `profitDistributionDetails_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `profitDistributions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`year` int NOT NULL,
	`totalProfit` decimal(15,2) NOT NULL,
	`totalQuotas` int NOT NULL,
	`profitPerQuota` decimal(15,2) NOT NULL,
	`distributionDate` date NOT NULL,
	`status` enum('pending','approved','distributed','cancelled') NOT NULL DEFAULT 'pending',
	`approvedBy` int,
	`approvedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `profitDistributions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `quotaHistory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`participantId` int NOT NULL,
	`action` enum('purchase','transfer_out','transfer_in','distribution') NOT NULL,
	`quantity` int NOT NULL,
	`value` decimal(15,2),
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `quotaHistory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `quotaTransfers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`fromParticipantId` int NOT NULL,
	`toParticipantId` int NOT NULL,
	`quantity` int NOT NULL,
	`value` decimal(15,2) NOT NULL,
	`transferDate` date NOT NULL,
	`status` enum('pending','approved','completed','rejected') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `quotaTransfers_id` PRIMARY KEY(`id`)
);
