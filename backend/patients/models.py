from django.db import models
from api.models import User
from hospitals.models import Hospital, Department
from staff.models import StaffMember

class Patient(models.Model):
    """Patient Model"""
    
    class Status(models.TextChoices):
        ACTIVE = 'ACTIVE', 'Active'
        DISCHARGED = 'DISCHARGED', 'Discharged'
        CRITICAL = 'CRITICAL', 'Critical'
        DECEASED = 'DECEASED', 'Deceased'
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='patient_profile')
    patient_id = models.CharField(max_length=50, unique=True)
    hospital = models.ForeignKey(Hospital, on_delete=models.CASCADE, related_name='patients')
    primary_doctor = models.ForeignKey(StaffMember, on_delete=models.SET_NULL, null=True, blank=True, related_name='primary_patients')
    department = models.ForeignKey(Department, on_delete=models.SET_NULL, null=True, blank=True)
    admission_date = models.DateTimeField()
    discharge_date = models.DateTimeField(blank=True, null=True)
    room_number = models.CharField(max_length=20, blank=True, null=True)
    bed_number = models.CharField(max_length=20, blank=True, null=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.ACTIVE)
    diagnosis = models.TextField(blank=True, null=True)
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'patients'
        ordering = ['-admission_date']
    
    def __str__(self):
        return f"{self.user.get_full_name()} ({self.patient_id})"


class VitalSigns(models.Model):
    """Patient Vital Signs tracking"""
    
    class VitalStatus(models.TextChoices):
        NORMAL = 'NORMAL', 'Normal'
        WARNING = 'WARNING', 'Warning'
        CRITICAL = 'CRITICAL', 'Critical'
    
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='vitals')
    recorded_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='recorded_vitals')
    blood_pressure_systolic = models.IntegerField(help_text="mmHg")
    blood_pressure_diastolic = models.IntegerField(help_text="mmHg")
    blood_sugar = models.IntegerField(help_text="mg/dL")
    heart_rate = models.IntegerField(help_text="bpm")
    temperature = models.DecimalField(max_digits=4, decimal_places=1, help_text="°F")
    oxygen_level = models.IntegerField(blank=True, null=True, help_text="%")
    weight = models.DecimalField(max_digits=5, decimal_places=2, blank=True, null=True, help_text="kg")
    status = models.CharField(max_length=20, choices=VitalStatus.choices, default=VitalStatus.NORMAL)
    notes = models.TextField(blank=True, null=True)
    recorded_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'vital_signs'
        ordering = ['-recorded_at']
    
    def __str__(self):
        return f"{self.patient.user.get_full_name()} - {self.recorded_at.strftime('%Y-%m-%d %H:%M')}"
    
    @property
    def blood_pressure(self):
        return f"{self.blood_pressure_systolic}/{self.blood_pressure_diastolic}"


class Appointment(models.Model):
    """Appointment Model"""
    
    class Status(models.TextChoices):
        SCHEDULED = 'SCHEDULED', 'Scheduled'
        CONFIRMED = 'CONFIRMED', 'Confirmed'
        IN_PROGRESS = 'IN_PROGRESS', 'In Progress'
        COMPLETED = 'COMPLETED', 'Completed'
        CANCELLED = 'CANCELLED', 'Cancelled'
        NO_SHOW = 'NO_SHOW', 'No Show'
    
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='appointments')
    doctor = models.ForeignKey(StaffMember, on_delete=models.CASCADE, related_name='appointments')
    hospital = models.ForeignKey(Hospital, on_delete=models.CASCADE, related_name='appointments')
    department = models.ForeignKey(Department, on_delete=models.SET_NULL, null=True, blank=True)
    appointment_date = models.DateField()
    appointment_time = models.TimeField()
    duration_minutes = models.PositiveIntegerField(default=30)
    appointment_type = models.CharField(max_length=100, help_text="e.g., Checkup, Follow-up, Consultation")
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.SCHEDULED)
    reason = models.TextField(blank=True, null=True)
    notes = models.TextField(blank=True, null=True)
    reminder_sent = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'appointments'
        ordering = ['appointment_date', 'appointment_time']
    
    def __str__(self):
        return f"{self.patient.user.get_full_name()} - Dr. {self.doctor.user.last_name} on {self.appointment_date}"
