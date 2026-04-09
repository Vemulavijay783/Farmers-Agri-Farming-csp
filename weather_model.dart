class Weather {
  final String location;
  final double temperature;
  final String condition;
  final int humidity;
  final double windSpeed;
  final int pressure;
  final DateTime dateTime;

  Weather({
    required this.location,
    required this.temperature,
    required this.condition,
    required this.humidity,
    required this.windSpeed,
    required this.pressure,
    required this.dateTime,
  });

  factory Weather.fromJson(Map<String, dynamic> json) {
    return Weather(
      location: json['location'] ?? 'Unknown',
      temperature: (json['temperature'] ?? 25.0).toDouble(),
      condition: json['condition'] ?? 'Clear',
      humidity: json['humidity'] ?? 60,
      windSpeed: (json['wind_speed'] ?? 10.0).toDouble(),
      pressure: json['pressure'] ?? 1013,
      dateTime: json['datetime'] != null
          ? DateTime.parse(json['datetime'])
          : DateTime.now(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'location': location,
      'temperature': temperature,
      'condition': condition,
      'humidity': humidity,
      'wind_speed': windSpeed,
      'pressure': pressure,
      'datetime': dateTime.toIso8601String(),
    };
  }
}
