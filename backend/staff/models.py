from django.db import models
from api.models import User
from hospitals.models import Hospital, Department

class StaffMember(models.Model):
    """Staff Member Model for Doctors, Nurses, and other staff"""
    
    class Specialization(models.TextChoices):
        CARDIOLOGY = 'CARDIOLOGY', 'Cardiology'
        NEUROLOGY = 'NEUROLOGY', 'Neurology'
        ORTHOPEDICS = 'ORTHOPEDICS', 'Orthopedics'
        PEDIATRICS = 'PEDIATRICS', 'Pediatrics'
        GENERAL = 'GENERAL', 'General Medicine'
        SURGERY = 'SURGERY', 'Surgery'
        EMERGENCY = 'EMERGENCY', 'Emergency Medicine'
        OTHER = 'OTHER', 'Other'
    
    class Status(models.TextChoices):
        ACTIVE = 'ACTIVE', 'Active'
        ON_LEAVE = 'ON_LEAVE', 'On Leave'
        INACTIVE = 'INACTIVE', 'Inactive'
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='staff_profile')
    hospital = models.ForeignKey(Hospital, on_delete=models.CASCADE, related_name='staff')
    department = models.ForeignKey(Department, on_delete=models.SET_NULL, null=True, blank=True, related_name='staff')
    employee_id = models.CharField(max_length=50, unique=True)
    specialization = models.CharField(max_length=20, choices=Specialization.choices, blank=True, null=True)
    qualification = models.CharField(max_length=200, blank=True, null=True)
    experience_years = models.PositiveIntegerField(default=0)
    license_number = models.CharField(max_length=100, blank=True, null=True)
    joining_date = models.DateField()
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.ACTIVE)
    shift = models.CharField(max_length=20, blank=True, null=True, help_text="e.g., Morning, Evening, Night")
    salary = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    contract_end_date = models.DateField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'staff_members'
        ordering = ['hospital', 'user__first_name']
    
    def __str__(self):
        return f"{self.user.get_full_name()} - {self.hospital.name}"


class StaffSchedule(models.Model):
    """Staff duty schedule model"""
    
    class DayOfWeek(models.TextChoices):
        MONDAY = 'MONDAY', 'Monday'
        TUESDAY = 'TUESDAY', 'Tuesday'
        WEDNESDAY = 'WEDNESDAY', 'Wednesday'
        THURSDAY = 'THURSDAY', 'Thursday'
        FRIDAY = 'FRIDAY', 'Friday'
        SATURDAY = 'SATURDAY', 'Saturday'
        SUNDAY = 'SUNDAY', 'Sunday'
    
    staff = models.ForeignKey(StaffMember, on_delete=models.CASCADE, related_name='schedules')
    day_of_week = models.CharField(max_length=10, choices=DayOfWeek.choices)
    start_time = models.TimeField()
    end_time = models.TimeField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'staff_schedules'
        ordering = ['day_of_week', 'start_time']
    
    def __str__(self):
        return f"{self.staff.user.get_full_name()} - {self.day_of_week}"
