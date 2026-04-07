# Database Setup

## 1. Run schema
mysql -u root -p < schema.sql

## 2. Run seed (optional)
mysql -u root -p realtss_schemav11 < seed.sql

## Notes
- MySQL required
- Engine: InnoDB
