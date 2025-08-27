import logging

from pythonjsonlogger import jsonlogger

# Create a logger instance
my_logger = logging.getLogger(__name__)
my_logger.setLevel(logging.INFO)

# Create a file handler
log_file = '/Users/docrob/logs/python.log'
file_handler = logging.FileHandler(log_file)

# Create a JSON formatter
# Note: JSON formatted logs work well with Datadog
formatter = jsonlogger.JsonFormatter(
    '%(asctime)s %(levelname)s %(name)s [%(filename)s:%(lineno)d] ' 
    '- %(message)s'
)

file_handler.setFormatter(formatter)
my_logger.addHandler(file_handler)
